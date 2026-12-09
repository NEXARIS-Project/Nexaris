import assert from "node:assert/strict";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { test } from "node:test";
import { CreateEnquiryDto } from "./create-enquiry.dto.js";

const validEnquiry = {
  name: "Alex Rivera",
  email: "alex@example.test",
  phone: "+573001234567",
  projectType: "WEBSITE",
  description: "Necesitamos una nueva experiencia digital para el equipo.",
  privacyAccepted: true,
};

test("CreateEnquiryDto validates the international phone number", async (t) => {
  await t.test("accepts a valid international number", async () => {
    const dto = plainToInstance(CreateEnquiryDto, validEnquiry);
    assert.deepEqual(await validate(dto), []);
  });

  await t.test("requires a phone number", async () => {
    const errors = await validate(
      plainToInstance(CreateEnquiryDto, { ...validEnquiry, phone: undefined }),
    );
    assert.ok(errors.some(({ property }) => property === "phone"));
  });

  await t.test("rejects letters and unsupported phone formatting", async () => {
    const dto = plainToInstance(CreateEnquiryDto, {
      ...validEnquiry,
      phone: "+57 ABC 456",
    });
    const errors = await validate(dto);
    const phoneError = errors.find(({ property }) => property === "phone");
    assert.ok(phoneError?.constraints?.matches);
  });
});
