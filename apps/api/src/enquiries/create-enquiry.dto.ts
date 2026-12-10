import { Transform } from "class-transformer";
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  Matches,
} from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export const PROJECT_TYPES = [
  "WEBSITE",
  "ECOMMERCE",
  "SOFTWARE",
  "AUTOMATION_AI",
  "DESIGN",
  "CONSULTING",
  "OTHER",
] as const;
export const BUDGETS = [
  "UNDER_2K",
  "2K_5K",
  "5K_10K",
  "10K_25K",
  "OVER_25K",
  "UNSURE",
] as const;

export class CreateEnquiryDto {
  @ApiProperty({ minLength: 2, maxLength: 100, example: "Alex Rivera" })
  @Transform(({ value }) =>
    typeof value === "string" ? value.trim().replace(/\s+/gu, " ") : value,
  )
  @IsString()
  @Length(2, 100)
  name!: string;

  @ApiProperty({ format: "email", maxLength: 254 })
  @Transform(({ value }) =>
    typeof value === "string" ? value.trim().toLowerCase() : value,
  )
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @ApiProperty({ maxLength: 30, example: "+1 415 555 0132" })
  @Transform(({ value }) =>
    typeof value === "string" ? value.trim().replace(/\s+/gu, " ") : value,
  )
  @IsString()
  @Length(7, 30)
  @Matches(/^\+?[0-9][0-9\s().-]{5,28}[0-9]$/u, {
    message: "El n\u00famero de contacto no tiene un formato v\u00e1lido.",
  })
  phone!: string;

  @ApiPropertyOptional({ maxLength: 120 })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === "string"
      ? value.trim().replace(/\s+/gu, " ") || undefined
      : value,
  )
  @IsString()
  @MaxLength(120)
  company?: string;

  @ApiProperty({ enum: PROJECT_TYPES })
  @IsIn(PROJECT_TYPES)
  projectType!: (typeof PROJECT_TYPES)[number];

  @ApiPropertyOptional({ enum: BUDGETS })
  @IsOptional()
  @IsIn(BUDGETS)
  budget?: (typeof BUDGETS)[number];

  @ApiProperty({ minLength: 20, maxLength: 4000 })
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @Length(20, 4000)
  description!: string;

  @ApiProperty({ type: Boolean })
  @IsBoolean()
  privacyAccepted!: boolean;

  @ApiPropertyOptional({
    maxLength: 200,
    description: "Spam honeypot; leave empty.",
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  website?: string;
}
