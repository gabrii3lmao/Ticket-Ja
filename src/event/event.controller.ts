import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import {
  CurrentUser,
  type UserPayload,
} from 'src/auth/decorators/current-user.decorator';
import { Public } from 'src/auth/decorators/public.decorator';
import { ActiveUserPipe } from 'src/auth/pipes/active-user.pipe';
import { QueryEventDto } from './dto/query-event.dto';
import { QueryManagedEventDto } from './dto/query-managed-event.dto';
import { UpdateEventStatusDto } from './dto/update-event-status.dto';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'generated/prisma/enums';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { SkipThrottle } from '@nestjs/throttler';
import {
  ApiCreateEvent,
  ApiDeleteEvent,
  ApiEventTags,
  ApiGetEvent,
  ApiListEvents,
  ApiListManagedEvents,
  ApiUpdateEvent,
  ApiUpdateEventStatus,
} from './event.swagger';

@ApiEventTags()
@Controller('event')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Post()
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiCreateEvent()
  create(
    @Body() data: CreateEventDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.eventService.create(data, user);
  }

  @Public()
  @Get()
  @UseInterceptors(CacheInterceptor)
  @ApiListEvents()
  getAll(@Query() paginationDto: QueryEventDto) {
    return this.eventService.findAll(paginationDto);
  }

  @Get('mine')
  @SkipThrottle({ short: true })
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiListManagedEvents()
  getManaged(
    @Query() query: QueryManagedEventDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.eventService.findManaged(query, user);
  }

  @Public()
  @Get(':id')
  @UseInterceptors(CacheInterceptor)
  @ApiGetEvent()
  getById(@Param('id') id: string) {
    return this.eventService.findOne(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiDeleteEvent()
  delete(
    @Param('id') id: string,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.eventService.delete(id, user);
  }

  @Put(':id')
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiUpdateEvent()
  update(
    @Param('id') id: string,
    @Body() data: UpdateEventDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.eventService.update(id, user, data);
  }

  @Patch(':id/status')
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiUpdateEventStatus()
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateEventStatusDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.eventService.updateStatus(id, user, dto.status);
  }
}
