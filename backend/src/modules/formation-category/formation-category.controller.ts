import {
  Controller,
  Post,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { FormationCategoryService } from './formation-category.service';
import {
  AttachCategoryDto,
  BulkReplaceCategoriesDto,
  FormationCategoryResponseDto,
} from './dto';
import { Roles } from '../../common/decorators';
import { RoleName } from '../../common/constants/roles.constant';

@Controller('formation-categories')
export class FormationCategoryController {
  constructor(
    private readonly formationCategoryService: FormationCategoryService,
  ) {}

  // ============================================
  // ADMIN ENDPOINTS ONLY (ADMIN+)
  // Relationship lifecycle management only
  // ============================================

  /**
   * POST /api/formation-categories/attach
   * Attach a category to a formation
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('attach')
  @HttpCode(HttpStatus.CREATED)
  async attachCategory(
    @Body() dto: AttachCategoryDto,
  ): Promise<FormationCategoryResponseDto> {
    return this.formationCategoryService.attachCategory(dto);
  }

  /**
   * DELETE /api/formation-categories/detach/:formationId/:categoryId
   * Detach a category from a formation
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Delete('detach/:formationId/:categoryId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async detachCategory(
    @Param('formationId', ParseUUIDPipe) formationId: string,
    @Param('categoryId', ParseUUIDPipe) categoryId: string,
  ): Promise<void> {
    return this.formationCategoryService.detachCategory(formationId, categoryId);
  }

  /**
   * POST /api/formation-categories/bulk-replace
   * Replace all categories for a formation (atomic)
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('bulk-replace')
  @HttpCode(HttpStatus.OK)
  async bulkReplaceCategories(
    @Body() dto: BulkReplaceCategoriesDto,
  ): Promise<FormationCategoryResponseDto[]> {
    return this.formationCategoryService.bulkReplaceCategories(dto);
  }
}
