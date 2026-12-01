import { BadRequestException, Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";
import { CreateEnquiryDto } from "./create-enquiry.dto.js";

@Injectable()
export class EnquiriesService {
  constructor(private readonly database: DatabaseService) {}

  async create(input: CreateEnquiryDto) {
    if (!input.privacyAccepted)
      throw new BadRequestException({
        message: "Debes aceptar el aviso de privacidad para continuar.",
        code: "PRIVACY_REQUIRED",
      });
    if (input.website)
      throw new BadRequestException({
        message:
          "No pudimos procesar tu solicitud. Revisa los datos e inténtalo de nuevo.",
        code: "INVALID_REQUEST",
      });

    const saved = await this.database.enquiry.create({
      data: {
        name: input.name,
        email: input.email,
        company: input.company,
        projectType: input.projectType,
        budget: input.budget,
        description: input.description,
        privacyAccepted: input.privacyAccepted,
      },
      select: { id: true, createdAt: true },
    });
    return { id: saved.id, receivedAt: saved.createdAt.toISOString() };
  }
}
