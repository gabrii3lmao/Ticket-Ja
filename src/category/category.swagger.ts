import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

export const ApiCategoryTags = () => applyDecorators(ApiTags('category'));

export const ApiCreateCategory = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Create a new category' }),
    ApiResponse({
      status: 201,
      description: 'Category created successfully',
    }),
  );

export const ApiListCategories = () =>
  applyDecorators(
    ApiOperation({ summary: 'List all categories' }),
    ApiResponse({
      status: 200,
      description: 'Returns paginated list of categories',
    }),
  );

export const ApiGetCategory = () =>
  applyDecorators(
    ApiOperation({ summary: 'Get category by ID' }),
    ApiResponse({ status: 200, description: 'Returns the category' }),
    ApiResponse({ status: 404, description: 'Category not found' }),
  );

export const ApiUpdateCategory = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Update a category' }),
    ApiResponse({
      status: 200,
      description: 'Category updated successfully',
    }),
    ApiResponse({ status: 404, description: 'Category not found' }),
  );

export const ApiDeleteCategory = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Delete a category' }),
    ApiResponse({
      status: 204,
      description: 'Category deleted successfully',
    }),
    ApiResponse({ status: 404, description: 'Category not found' }),
  );
