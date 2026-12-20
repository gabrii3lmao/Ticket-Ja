import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

export const ApiOrderTags = () => applyDecorators(ApiTags('order'));

export const ApiCreateOrder = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Purchase tickets' }),
    ApiResponse({
      status: 201,
      description:
        'Order created successfully with payment in PENDING status awaiting admin confirmation',
    }),
    ApiResponse({
      status: 400,
      description: 'Bad request or insufficient stock',
    }),
    ApiResponse({ status: 401, description: 'Unauthorized' }),
    ApiResponse({ status: 404, description: 'User or category not found' }),
  );
