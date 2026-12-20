import { Controller, Get, Patch, Param, Query } from '@nestjs/common';
import { TicketService } from './ticket.service';
import { QueryTicketDto } from './dto/query-ticket.dto';
import {
  CurrentUser,
  type UserPayload,
} from 'src/auth/decorators/current-user.decorator';
import { ActiveUserPipe } from 'src/auth/pipes/active-user.pipe';
import { Role } from 'generated/prisma/enums';
import { Roles } from 'src/auth/decorators/roles.decorator';
import {
  ApiGetTicket,
  ApiListTickets,
  ApiMarkTicketAsUsed,
  ApiTicketTags,
  ApiValidateTicket,
} from './ticket.swagger';

@ApiTicketTags()
@Controller('ticket')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Get()
  @ApiListTickets()
  findAll(
    @Query() queryDto: QueryTicketDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.ticketService.findAll(queryDto, user.id);
  }

  @Get('/validate/:code')
  @ApiValidateTicket()
  validate(
    @Param('code') code: string,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.ticketService.validate(code, user);
  }

  @Get(':id')
  @ApiGetTicket()
  findOne(
    @Param('id') id: string,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.ticketService.findOne(id, user);
  }

  @Patch(':id/use')
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiMarkTicketAsUsed()
  markAsUsed(
    @Param('id') id: string,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.ticketService.markAsUsed(id, user);
  }
}
