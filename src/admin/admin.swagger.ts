import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

export const ApiAdminTags = () => applyDecorators(ApiTags('admin'));

export const ApiListAdminEvents = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'List all events for management' }),
    ApiResponse({ status: 200, description: 'Returns paginated events' }),
  );

export const ApiListAdminVenues = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'List all venues for management' }),
    ApiResponse({ status: 200, description: 'Returns paginated venues' }),
  );

export const ApiListOrganizerApplications = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'List organizer applications' }),
    ApiResponse({
      status: 200,
      description: 'Returns paginated organizer applications',
    }),
  );

export const ApiGetOrganizerApplication = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Get an organizer application by ID' }),
    ApiResponse({ status: 200, description: 'Returns the application' }),
    ApiResponse({ status: 404, description: 'Application not found' }),
  );

export const ApiApproveOrganizerApplication = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Approve an organizer application' }),
    ApiResponse({
      status: 200,
      description: 'Organizer approved successfully',
    }),
    ApiResponse({ status: 400, description: 'Application is not pending' }),
    ApiResponse({ status: 404, description: 'Application not found' }),
  );

export const ApiRejectOrganizerApplication = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Reject an organizer application' }),
    ApiResponse({
      status: 200,
      description: 'Organizer rejected successfully',
    }),
    ApiResponse({ status: 400, description: 'Application is not pending' }),
    ApiResponse({ status: 404, description: 'Application not found' }),
  );

export const ApiListPaymentRequests = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'List orders pending payment confirmation' }),
    ApiResponse({
      status: 200,
      description: 'Returns paginated orders with optional status filter',
    }),
  );

export const ApiGetPaymentRequest = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Get order detail with payment info' }),
    ApiResponse({ status: 200, description: 'Order details returned' }),
    ApiResponse({ status: 404, description: 'Order not found' }),
  );

export const ApiConfirmPaymentRequest = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Confirm payment for an order' }),
    ApiResponse({
      status: 200,
      description: 'Payment confirmed, order marked as PAID',
    }),
    ApiResponse({ status: 404, description: 'Payment not found' }),
  );

export const ApiRejectPaymentRequest = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Reject payment for an order' }),
    ApiResponse({
      status: 200,
      description: 'Payment rejected, order canceled, stock released',
    }),
    ApiResponse({ status: 404, description: 'Payment not found' }),
  );
