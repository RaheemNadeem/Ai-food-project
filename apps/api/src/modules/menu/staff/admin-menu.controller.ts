import { Body, Controller, Patch, Post, Put, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/roles.decorator';
import { MenuService } from '../menu.service';
import { CreateCategoryDto, PatchCategoryDto } from './dto/category.dto';
import { CreateItemDto, PatchItemDto, SetItemModifierGroupsDto } from './dto/item.dto';
import { CreateModifierGroupDto, CreateModifierOptionDto } from './dto/modifiers.dto';

@Controller('admin/menu')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('STAFF', 'ADMIN')
export class AdminMenuController {
  constructor(private readonly menu: MenuService) {}

  @Post('categories')
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.menu.createCategory(dto);
  }

  @Patch('categories/:categoryId')
  patchCategory(@Param('categoryId') categoryId: string, @Body() dto: PatchCategoryDto) {
    return this.menu.patchCategory(categoryId, dto);
  }

  @Post('items')
  createItem(@Body() dto: CreateItemDto) {
    return this.menu.createItem(dto);
  }

  @Patch('items/:itemId')
  patchItem(@Param('itemId') itemId: string, @Body() dto: PatchItemDto) {
    return this.menu.patchItem(itemId, dto);
  }

  @Post('modifier-groups')
  createModifierGroup(@Body() dto: CreateModifierGroupDto) {
    return this.menu.createModifierGroup(dto);
  }

  @Post('modifier-groups/:modifierGroupId/options')
  addOption(@Param('modifierGroupId') modifierGroupId: string, @Body() dto: CreateModifierOptionDto) {
    return this.menu.addModifierOption(modifierGroupId, dto);
  }

  @Put('items/:itemId/modifier-groups')
  setItemModifierGroups(@Param('itemId') itemId: string, @Body() dto: SetItemModifierGroupsDto) {
    return this.menu.setItemModifierGroups(itemId, dto.modifierGroupIds);
  }
}
