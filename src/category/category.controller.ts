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
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { QueryCategoryDto } from './dto/query-category.dto';
import { Public } from 'src/auth/decorators/public.decorator';
import {
  CurrentUser,
  type UserPayload,
} from 'src/auth/decorators/current-user.decorator';
import { ActiveUserPipe } from 'src/auth/pipes/active-user.pipe';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'generated/prisma/enums';
import { CacheInterceptor } from '@nestjs/cache-manager';
import {
  ApiCategoryTags,
  ApiCreateCategory,
  ApiDeleteCategory,
  ApiGetCategory,
  ApiListCategories,
  ApiUpdateCategory,
} from './category.swagger';

@ApiCategoryTags()
@Controller('event/:eventId/category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiCreateCategory()
  create(
    @Param('eventId') eventId: string,
    @Body() createCategoryDto: CreateCategoryDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.categoryService.create(createCategoryDto, eventId, user);
  }

  @Public()
  @Get()
  @UseInterceptors(CacheInterceptor)
  @ApiListCategories()
  findAll(@Param('eventId') eventId: string, @Query() query: QueryCategoryDto) {
    return this.categoryService.findAll(query, eventId);
  }

  @Public()
  @Get(':id')
  @UseInterceptors(CacheInterceptor)
  @ApiGetCategory()
  findOne(@Param('id') id: string) {
    return this.categoryService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiUpdateCategory()
  update(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.categoryService.update(id, user, updateCategoryDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Roles(Role.ADMIN, Role.ORGANIZER)
  @ApiDeleteCategory()
  remove(
    @Param('id') id: string,
    @CurrentUser(ActiveUserPipe) user: UserPayload,
  ) {
    return this.categoryService.remove(id, user);
  }
}
