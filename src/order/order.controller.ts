import { Body, Controller, Headers, Post } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import {
  CurrentUser,
  type UserPayload,
} from 'src/auth/decorators/current-user.decorator';
import { ActiveUserPipe } from 'src/auth/pipes/active-user.pipe';
import { Throttle } from '@nestjs/throttler';
import { ApiCreateOrder, ApiOrderTags } from './order.swagger';

@ApiOrderTags()
@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @Throttle({ medium: { limit: 5, ttl: 10000 } })
  @ApiCreateOrder()
  create(
    @Body() dto: CreateOrderDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
    @Headers('idempotency-key') idempotencyKey?: string,
  ) {
    return this.orderService.create(dto, user.id, idempotencyKey);
  }
}
