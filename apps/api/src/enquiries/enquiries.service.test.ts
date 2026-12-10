import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { BadRequestException } from "@nestjs/common";
import { EnquiriesService } from "./enquiries.service.js";
import type { CreateEnquiryDto } from "./create-enquiry.dto.js";

const valid: CreateEnquiryDto = {
  name: "Alex Rivera",
  email: "alex@example.test",
  phone: "+57 300 123 4567",
  projectType: "WEBSITE",
  description: "Necesitamos una nueva experiencia digital para nuestro equipo.",
  privacyAccepted: true,
};
let callCount: number;
let lastArguments: unknown;
let createImplementation: (
  args: unknown,
) => Promise<{ id: string; createdAt: Date }>;
const database = {
  enquiry: {
    create: (args: unknown) => {
      callCount++;
      lastArguments = args;
      return createImplementation(args);
    },
  },
};
let notificationCount: number;
let notificationImplementation: () => Promise<void>;
const telegram = {
  sendNewEnquiry: async () => {
    notificationCount++;
    await notificationImplementation();
  },
};
const service = new EnquiriesService(database as never, telegram as never);

beforeEach(() => {
  process.env.PUBLIC_ENQUIRIES_ENABLED = "true";
  callCount = 0;
  notificationCount = 0;
  notificationImplementation = async () => {};
  lastArguments = undefined;
  createImplementation = async () => ({
    id: "00000000-0000-4000-8000-000000000001",
    createdAt: new Date("2026-11-30T12:00:00Z"),
  });
});

test("EnquiriesService", async (t) => {
  await t.test("rejects public enquiries when the feature flag is disabled", async () => {
    process.env.PUBLIC_ENQUIRIES_ENABLED = "false";
    await assert.rejects(
      service.create(valid),
      (error: unknown) =>
        error instanceof Error && "getStatus" in error &&
        (error as { getStatus: () => number }).getStatus() === 503,
    );
    assert.equal(callCount, 0);
    assert.equal(notificationCount, 0);
  });

  await t.test("persists a valid enquiry and returns a receipt", async () => {
    const result = await service.create(valid);
    assert.deepEqual(result, {
      id: "00000000-0000-4000-8000-000000000001",
      receivedAt: "2026-11-30T12:00:00.000Z",
    });
    assert.equal(callCount, 1);
    assert.equal(notificationCount, 1);
    assert.deepEqual(
      (lastArguments as { data: Record<string, unknown> }).data,
      {
        name: "Alex Rivera",
        email: "alex@example.test",
        phone: "+57 300 123 4567",
        company: undefined,
        projectType: "WEBSITE",
        budget: undefined,
        description: valid.description,
        privacyAccepted: true,
      },
    );
  });

  await t.test(
    "rejects an enquiry without privacy acknowledgement",
    async () => {
      await assert.rejects(
        service.create({ ...valid, privacyAccepted: false }),
        BadRequestException,
      );
      assert.equal(callCount, 0);
    },
  );

  await t.test(
    "rejects a filled honeypot without writing a record",
    async () => {
      await assert.rejects(
        service.create({ ...valid, website: "spam" }),
        BadRequestException,
      );
      assert.equal(callCount, 0);
      assert.equal(notificationCount, 0);
    },
  );

  await t.test(
    "propagates storage failure instead of returning success",
    async () => {
      createImplementation = async () => {
        throw new Error("database unavailable");
      };
      await assert.rejects(service.create(valid), /database unavailable/u);
      assert.equal(callCount, 1);
    },
  );

  await t.test(
    "returns the persisted receipt when Telegram delivery unexpectedly throws",
    async () => {
      notificationImplementation = async () => {
        throw new Error("notification unavailable");
      };

      const result = await service.create(valid);

      assert.equal(callCount, 1);
      assert.equal(notificationCount, 1);
      assert.equal(result.id, "00000000-0000-4000-8000-000000000001");
    },
  );
});
