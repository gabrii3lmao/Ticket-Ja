import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { VenueService } from './venue.service';
import { CreateVenueDto } from './dto/create-venue.dto';
import { UpdateVenueDto } from './dto/update-venue.dto';
import { QueryVenueDto } from './dto/query-venue.dto';
import { Public } from 'src/auth/decorators/public.decorator';
import {
  CurrentUser,
  type UserPayload,
} from 'src/auth/decorators/current-user.decorator';
import { ActiveUserPipe } from 'src/auth/pipes/active-user.pipe';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'generated/prisma/enums';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { SkipThrottle } from '@nestjs/throttler';
import {
  ApiCreateVenue,
  ApiDeleteVenue,
  ApiGetVenue,
  ApiListManagedVenues,
  ApiListVenues,
  ApiUpdateVenue,
  ApiVenueTags,
} from './venue.swagger';

@ApiVenueTags()
@Controller('venue')
export class VenueController {
  constructor(private readonly venueService: VenueService) {}

  @Post()
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiCreateVenue()
  create(
    @Body() data: CreateVenueDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.venueService.create(data, user.id);
  }

  @Public()
  @Get()
  @UseInterceptors(CacheInterceptor)
  @ApiListVenues()
  findAll(@Query() query: QueryVenueDto) {
    return this.venueService.findAll(query);
  }

  @Get('mine')
  @SkipThrottle({ short: true })
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiListManagedVenues()
  findManaged(
    @Query() query: QueryVenueDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.venueService.findManaged(query, user);
  }

  @Public()
  @Get(':id')
  @UseInterceptors(CacheInterceptor)
  @ApiGetVenue()
  findOne(@Param('id') id: string) {
    return this.venueService.findOne(id);
  }

  @Put(':id')
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiUpdateVenue()
  update(
    @Param('id') id: string,
    @Body() data: UpdateVenueDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.venueService.update(id, user, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiDeleteVenue()
  delete(
    @Param('id') id: string,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.venueService.delete(id, user);
  }
}
