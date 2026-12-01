import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { ApiCreatedResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import { CreateEnquiryDto } from "./create-enquiry.dto.js";
import { EnquiriesService } from "./enquiries.service.js";

@ApiTags("enquiries")
@Controller("enquiries")
export class EnquiriesController {
  constructor(private readonly enquiries: EnquiriesService) {}
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  @ApiOperation({ summary: "Create a project enquiry" })
  @ApiCreatedResponse({ description: "The enquiry has been persisted." })
  create(@Body() body: CreateEnquiryDto) {
    return this.enquiries.create(body);
  }
}
