import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

export const ApiVenueTags = () => applyDecorators(ApiTags('venue'));

export const ApiCreateVenue = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Create a new venue' }),
    ApiResponse({ status: 201, description: 'Venue created successfully' }),
  );

export const ApiListVenues = () =>
  applyDecorators(
    ApiOperation({ summary: 'List all venues' }),
    ApiResponse({
      status: 200,
      description: 'Returns paginated list of venues',
    }),
  );

export const ApiListManagedVenues = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({
      summary: 'List venues for management (own venues for organizers)',
    }),
    ApiResponse({ status: 200, description: 'Returns paginated venues' }),
  );

export const ApiGetVenue = () =>
  applyDecorators(
    ApiOperation({ summary: 'Get venue by ID' }),
    ApiResponse({ status: 200, description: 'Returns the venue' }),
    ApiResponse({ status: 404, description: 'Venue not found' }),
  );

export const ApiUpdateVenue = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Update a venue' }),
    ApiResponse({ status: 200, description: 'Venue updated successfully' }),
    ApiResponse({ status: 404, description: 'Venue not found' }),
  );

export const ApiDeleteVenue = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Delete a venue' }),
    ApiResponse({ status: 204, description: 'Venue deleted successfully' }),
    ApiResponse({ status: 404, description: 'Venue not found' }),
  );
