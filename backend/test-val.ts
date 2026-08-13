import 'reflect-metadata';
import { validateSync, IsUUID, IsOptional } from 'class-validator';
import { plainToInstance, Transform } from 'class-transformer';

class Dto {
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsUUID()
  @IsOptional()
  categoryId?: string | null;
}

const instance1 = plainToInstance(Dto, { categoryId: '' });
console.log('Empty string:', validateSync(instance1).map(e => e.constraints));

const instance2 = plainToInstance(Dto, { categoryId: null });
console.log('Null:', validateSync(instance2).map(e => e.constraints));

const instance3 = plainToInstance(Dto, {});
console.log('Missing:', validateSync(instance3).map(e => e.constraints));
