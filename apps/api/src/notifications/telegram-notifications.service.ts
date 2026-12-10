import { Injectable, Logger } from "@nestjs/common";

type EnquiryNotification = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string | null;
  projectType: string;
  budget?: string | null;
  description: string;
  createdAt: Date;
};

@Injectable()
export class TelegramNotificationsService {
  private readonly logger = new Logger(TelegramNotificationsService.name);

  async sendNewEnquiry(enquiry: EnquiryNotification): Promise<void> {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
      this.logger.warn(
        "Telegram notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured.",
      );
      return;
    }

    const text = this.formatEnquiry(enquiry);
    try {
      const response = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
            disable_web_page_preview: true,
          }),
          signal: AbortSignal.timeout(8_000),
        },
      );
      if (!response.ok) {
        this.logger.error(
          `Telegram notification failed with HTTP ${response.status}.`,
        );
        return;
      }
      const result = (await response.json()) as { ok?: boolean };
      if (!result.ok) {
        this.logger.error("Telegram rejected the notification.");
        return;
      }
      this.logger.log(
        "New enquiry notification delivered to the configured Telegram group.",
      );
    } catch {
      this.logger.error("Telegram notification could not be delivered.");
    }
  }

  private formatEnquiry(enquiry: EnquiryNotification): string {
    const escape = (value: string) =>
      value
        .replace(/&/gu, "&amp;")
        .replace(/</gu, "&lt;")
        .replace(/>/gu, "&gt;");
    const projectTypes: Record<string, string> = {
      WEBSITE: "Sitio web o landing page",
      ECOMMERCE: "E-commerce o catálogo",
      SOFTWARE: "Software o aplicación",
      AUTOMATION_AI: "Automatización o inteligencia artificial",
      DESIGN: "Diseño de producto digital",
      CONSULTING: "Consultoría o soporte",
      OTHER: "Otro / por definir",
    };
    const budgets: Record<string, string> = {
      UNDER_2K: "Menos de USD 2.000",
      "2K_5K": "USD 2.000 – 5.000",
      "5K_10K": "USD 5.000 – 10.000",
      "10K_25K": "USD 10.000 – 25.000",
      OVER_25K: "Más de USD 25.000",
      UNSURE: "Aún no lo sabe",
    };
    const optional = (label: string, value?: string | null) =>
      value ? `<b>${label}:</b> ${escape(value)}\n` : "";
    const description =
      enquiry.description.length > 2800
        ? enquiry.description.slice(0, 2800) + "…"
        : enquiry.description;
    const date = new Intl.DateTimeFormat("es-CO", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "America/Bogota",
    }).format(enquiry.createdAt);

    return [
      "<b>NUEVA SOLICITUD DE PROYECTO - NEXARIS</b>",
      "<i>El equipo puede revisar la necesidad y definir el siguiente paso.</i>",
      "",
      `<b>Cliente:</b> ${escape(enquiry.name)}`,
      `<b>Correo:</b> ${escape(enquiry.email)}`,
      `<b>Tel\u00e9fono / WhatsApp:</b> ${escape(enquiry.phone)}`,
      optional("Empresa", enquiry.company).trimEnd(),
      "",
      "<b>QUÉ ESTÁ BUSCANDO</b>",
      `<b>Servicio:</b> ${escape(projectTypes[enquiry.projectType] ?? enquiry.projectType)}`,
      optional(
        "Presupuesto que indicó el cliente",
        enquiry.budget
          ? (budgets[enquiry.budget] ?? enquiry.budget)
          : undefined,
      ).trimEnd(),
      "<b>Necesidad y contexto:</b>",
      escape(description),
      "",
      `<b>Recibido:</b> ${escape(date)}`,
      `<b>Referencia:</b> #${escape(enquiry.id)}`,
      "",
      "<i>Siguiente paso: revisar la necesidad, aclarar el alcance con el cliente y definir la propuesta y el precio manualmente. Este mensaje no es una cotización.</i>",
    ]
      .filter(Boolean)
      .join("\n");
  }
}
