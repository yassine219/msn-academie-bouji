import { IsUUID, IsNotEmpty } from 'class-validator';

export class AttachCategoryDto {
  @IsUUID()
  @IsNotEmpty()
  formationId: string;

  @IsUUID()
  @IsNotEmpty()
  categoryId: string;
}
