import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

export const ApiEventTags = () => applyDecorators(ApiTags('event'));

export const ApiCreateEvent = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Create a new event' }),
    ApiResponse({ status: 201, description: 'Event created successfully' }),
    ApiResponse({ status: 404, description: 'User not found' }),
  );

export const ApiListEvents = () =>
  applyDecorators(
    ApiOperation({ summary: 'Get all events' }),
    ApiResponse({ status: 200, description: 'Returns list of events' }),
  );

export const ApiListManagedEvents = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({
      summary: 'List events for management (own events for organizers)',
    }),
    ApiResponse({ status: 200, description: 'Returns paginated events' }),
  );

export const ApiGetEvent = () =>
  applyDecorators(
    ApiOperation({ summary: 'Get event by ID' }),
    ApiResponse({ status: 200, description: 'Returns the event' }),
    ApiResponse({ status: 404, description: 'Event not found' }),
  );

export const ApiDeleteEvent = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Delete an event' }),
    ApiResponse({ status: 204, description: 'Event deleted successfully' }),
    ApiResponse({ status: 404, description: 'Event not found' }),
  );

export const ApiUpdateEvent = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Update an event' }),
    ApiResponse({ status: 200, description: 'Event updated successfully' }),
    ApiResponse({ status: 404, description: 'Event not found' }),
  );

export const ApiUpdateEventStatus = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Update event status' }),
  );
