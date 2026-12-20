import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

export const ApiHealthTags = () => applyDecorators(ApiTags('health'));

export const ApiHealthCheck = () =>
  applyDecorators(
    ApiOperation({ summary: 'Check service health' }),
    ApiResponse({ status: 200, description: 'Service is healthy' }),
  );
