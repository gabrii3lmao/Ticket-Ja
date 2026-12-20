import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

export const ApiAuthTags = () => applyDecorators(ApiTags('auth'));

export const ApiRegister = () =>
  applyDecorators(
    ApiOperation({ summary: 'Register a new user' }),
    ApiResponse({ status: 201, description: 'User registered successfully' }),
    ApiResponse({ status: 409, description: 'Email already in use' }),
  );

export const ApiSignIn = () =>
  applyDecorators(
    ApiOperation({ summary: 'Sign in with email and password' }),
    ApiResponse({ status: 200, description: 'Returns JWT access token' }),
    ApiResponse({ status: 401, description: 'Invalid credentials' }),
  );

export const ApiRefreshToken = () =>
  applyDecorators(
    ApiOperation({ summary: 'Refresh access token using refresh token' }),
    ApiResponse({ status: 200, description: 'Returns new token pair' }),
    ApiResponse({
      status: 401,
      description: 'Invalid or expired refresh token',
    }),
  );

export const ApiLogout = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Revoke refresh token (logout)' }),
    ApiResponse({ status: 204, description: 'Refresh token revoked' }),
  );

export const ApiDeleteAccount = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Delete own account' }),
    ApiResponse({ status: 204, description: 'Account deleted successfully' }),
    ApiResponse({ status: 404, description: 'User not found' }),
  );

export const ApiGetMe = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Get the authenticated user' }),
    ApiResponse({ status: 200, description: 'Returns the current user' }),
  );

export const ApiGetMyOrganizerApplication = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({
      summary: "Get the authenticated user's organizer application",
    }),
    ApiResponse({
      status: 200,
      description: 'Returns the application or null',
    }),
  );

export const ApiSubmitOrganizerApplication = () =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Submit or resubmit an organizer application' }),
    ApiResponse({ status: 200, description: 'Application submitted' }),
    ApiResponse({ status: 409, description: 'Application already exists' }),
  );
