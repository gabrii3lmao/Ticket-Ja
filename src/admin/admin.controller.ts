import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Query,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'generated/prisma/enums';
import { QueryOrganizerApplication } from './dto/query-organizer-application.dto';
import { RejectReasonDto } from './dto/rejected-reason.dto';
import { QueryOrderDto } from './dto/query-order.dto';
import { RejectPaymentDto } from './dto/reject-payment.dto';
import { EventService } from 'src/event/event.service';
import { VenueService } from 'src/venue/venue.service';
import { QueryManagedEventDto } from 'src/event/dto/query-managed-event.dto';
import { QueryVenueDto } from 'src/venue/dto/query-venue.dto';
import {
  CurrentUser,
  type UserPayload,
} from 'src/auth/decorators/current-user.decorator';
import { ActiveUserPipe } from 'src/auth/pipes/active-user.pipe';
import { SkipThrottle } from '@nestjs/throttler';
import {
  ApiAdminTags,
  ApiApproveOrganizerApplication,
  ApiConfirmPaymentRequest,
  ApiGetOrganizerApplication,
  ApiGetPaymentRequest,
  ApiListAdminEvents,
  ApiListAdminVenues,
  ApiListOrganizerApplications,
  ApiListPaymentRequests,
  ApiRejectOrganizerApplication,
  ApiRejectPaymentRequest,
} from './admin.swagger';

@ApiAdminTags()
@Controller('admin')
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
    private readonly eventService: EventService,
    private readonly venueService: VenueService,
  ) {}

  @Get('events')
  @SkipThrottle({ short: true })
  @Roles(Role.ADMIN)
  @ApiListAdminEvents()
  listEvents(
    @Query() query: QueryManagedEventDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.eventService.findManaged(query, user);
  }

  @Get('venues')
  @SkipThrottle({ short: true })
  @Roles(Role.ADMIN)
  @ApiListAdminVenues()
  listVenues(
    @Query() query: QueryVenueDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.venueService.findManaged(query, user);
  }

  @Get('organizer-application')
  @SkipThrottle({ short: true })
  @Roles(Role.ADMIN)
  @ApiListOrganizerApplications()
  listOrganizerSummary(@Query() query: QueryOrganizerApplication) {
    return this.adminService.listOrganizerApplications(query);
  }

  @Get('organizer-application/:id')
  @SkipThrottle({ short: true })
  @Roles(Role.ADMIN)
  @ApiGetOrganizerApplication()
  findOrganizerApplication(@Param('id') id: string) {
    return this.adminService.getOrganizerApplicationById(id);
  }

  @Patch('organizer-application/:id/approve')
  @HttpCode(HttpStatus.OK)
  @Roles(Role.ADMIN)
  @ApiApproveOrganizerApplication()
  approveOrganizerApplication(@Param('id') id: string) {
    return this.adminService.approveOrganizerApplication(id);
  }

  @Patch('organizer-application/:id/reject')
  @HttpCode(HttpStatus.OK)
  @Roles(Role.ADMIN)
  @ApiRejectOrganizerApplication()
  rejectOrganizerApplication(
    @Param('id') id: string,
    @Body() rejectReason: RejectReasonDto,
  ) {
    return this.adminService.rejectOrganizerApplication(id, rejectReason);
  }

  @Get('payments-requests')
  @SkipThrottle({ short: true })
  @Roles(Role.ADMIN)
  @ApiListPaymentRequests()
  listOrders(@Query() query: QueryOrderDto) {
    return this.adminService.listOrders(query);
  }

  @Get('payments-requests/:id')
  @SkipThrottle({ short: true })
  @Roles(Role.ADMIN)
  @ApiGetPaymentRequest()
  findOrder(@Param('id') orderId: string) {
    return this.adminService.getOrderDetail(orderId);
  }

  @Patch('payments-requests/:id/confirm')
  @HttpCode(HttpStatus.OK)
  @Roles(Role.ADMIN)
  @ApiConfirmPaymentRequest()
  confirmPayment(@Param('id') orderId: string) {
    return this.adminService.confirmPayment(orderId);
  }

  @Patch('payments-requests/:id/reject')
  @HttpCode(HttpStatus.OK)
  @Roles(Role.ADMIN)
  @ApiRejectPaymentRequest()
  rejectPayment(@Param('id') orderId: string, @Body() dto: RejectPaymentDto) {
    return this.adminService.rejectPayment(orderId, dto.reason);
  }
}
