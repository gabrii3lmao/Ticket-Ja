import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './decorators/public.decorator';
import { Roles } from './decorators/roles.decorator';
import { Role } from 'generated/prisma/enums';
import { RegisterDto } from './dto/register.dto';
import { SubmitOrganizerApplicationDto } from './dto/organizer-application.dto';
import { SignInDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import {
  CurrentUser,
  type UserPayload,
} from './decorators/current-user.decorator';
import { ActiveUserPipe } from './pipes/active-user.pipe';
import { Throttle } from '@nestjs/throttler';
import {
  ApiAuthTags,
  ApiDeleteAccount,
  ApiGetMe,
  ApiGetMyOrganizerApplication,
  ApiLogout,
  ApiRefreshToken,
  ApiRegister,
  ApiSignIn,
  ApiSubmitOrganizerApplication,
} from './auth.swagger';

@ApiAuthTags()
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('register')
  @Throttle({ short: { limit: 3, ttl: 1000 } })
  @ApiRegister()
  register(@Body() data: RegisterDto) {
    return this.authService.register(data);
  }

  @Public()
  @Post('signin')
  @Throttle({ short: { limit: 3, ttl: 1000 } })
  @HttpCode(HttpStatus.OK)
  @ApiSignIn()
  async signIn(@Body() data: SignInDto) {
    return this.authService.login(data);
  }

  @Post('refresh')
  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiRefreshToken()
  refresh(@Body() data: RefreshTokenDto) {
    return this.authService.refreshTokens(data.refreshToken);
  }

  @Public()
  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiLogout()
  async logout(@Body() data: RefreshTokenDto) {
    await this.authService.logout(data.refreshToken);
  }

  @Delete('account')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiDeleteAccount()
  delete(@CurrentUser(ActiveUserPipe) user: UserPayload) {
    return this.authService.delete(user.id);
  }

  @Get('me')
  @ApiGetMe()
  me(@CurrentUser(ActiveUserPipe) user: UserPayload) {
    return this.authService.me(user.id);
  }

  @Get('organizer-application')
  @ApiGetMyOrganizerApplication()
  getMyOrganizerApplication(@CurrentUser(ActiveUserPipe) user: UserPayload) {
    return this.authService.getMyOrganizerApplication(user.id);
  }

  @Post('organizer-application')
  @HttpCode(HttpStatus.OK)
  @Roles(Role.BUYER)
  @ApiSubmitOrganizerApplication()
  submitOrganizerApplication(
    @Body() data: SubmitOrganizerApplicationDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.authService.submitOrganizerApplication(user, data);
  }
}
