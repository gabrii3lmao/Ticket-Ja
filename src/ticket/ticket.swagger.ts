import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

export const ApiTicketTags = () => applyDecorators(ApiTags('ticket'));

export const ApiListTickets = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'List current user tickets' }),
    ApiResponse({
      status: 200,
      description: 'Returns paginated list of tickets',
    }),
    ApiResponse({ status: 401, description: 'Unauthorized' }),
  );

export const ApiValidateTicket = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Validate a ticket by QR code' }),
    ApiParam({ name: 'code', description: 'Ticket code from QR scan' }),
    ApiResponse({ status: 200, description: 'Returns ticket validation info' }),
    ApiResponse({ status: 404, description: 'Ticket not found' }),
  );

export const ApiGetTicket = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Get a ticket by ID' }),
    ApiParam({ name: 'id', description: 'Ticket UUID' }),
    ApiResponse({ status: 200, description: 'Returns the ticket' }),
    ApiResponse({ status: 401, description: 'Unauthorized' }),
    ApiResponse({
      status: 403,
      description: 'Ticket not found or not yours',
    }),
    ApiResponse({ status: 404, description: 'Ticket not found' }),
  );

export const ApiMarkTicketAsUsed = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Mark ticket as used' }),
    ApiParam({ name: 'id', description: 'Ticket UUID' }),
    ApiResponse({ status: 200, description: 'Ticket marked as used' }),
    ApiResponse({ status: 400, description: 'Ticket is not valid' }),
    ApiResponse({ status: 401, description: 'Unauthorized' }),
    ApiResponse({
      status: 403,
      description: 'Ticket not found or not yours',
    }),
    ApiResponse({ status: 404, description: 'Ticket not found' }),
  );
