import { Module } from '@nestjs/common';
import { FormationCategoryController } from './formation-category.controller';
import { FormationCategoryService } from './formation-category.service';

@Module({
  controllers: [FormationCategoryController],
  providers: [FormationCategoryService],
  exports: [FormationCategoryService],
})
export class FormationCategoryModule {}
