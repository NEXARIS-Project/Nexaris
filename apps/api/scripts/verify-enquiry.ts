import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/client/client.js";

const id = process.argv[2];
if (!id || !/^[0-9a-f-]{36}$/iu.test(id))
  throw new Error("Pass a persisted enquiry UUID.");
const client = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});
try {
  const enquiry = await client.enquiry.findUnique({
    where: { id },
    select: { status: true, createdAt: true },
  });
  if (!enquiry) throw new Error("No persisted enquiry exists for that UUID.");
  console.log(
    `Persisted enquiry verified: status=${enquiry.status}, createdAt=${enquiry.createdAt.toISOString()}`,
  );
} finally {
  await client.$disconnect();
}
