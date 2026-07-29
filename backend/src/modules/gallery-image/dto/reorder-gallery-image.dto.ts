import { IsUUID, IsInt, Min } from 'class-validator';

export class ReorderGalleryImageDto {
  @IsUUID()
  id: string;

  @IsInt()
  @Min(0)
  order: number;
}
