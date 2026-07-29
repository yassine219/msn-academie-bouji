import { IsUUID, IsNotEmpty, IsArray, ArrayMinSize } from 'class-validator';

export class BulkReplaceCategoriesDto {
  @IsUUID()
  @IsNotEmpty()
  formationId: string;

  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMinSize(0)
  categoryIds: string[];
}
