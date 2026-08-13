import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateFormationDto } from './src/modules/formation/dto/create-formation.dto';

async function main() {
  // Test 1: categoryId is empty string
  const dto1 = plainToInstance(CreateFormationDto, {
    title: 'Test Formation',
    description: 'A test',
    price: 100,
    status: 'DRAFT',
    categoryId: '',
  });
  console.log('Test 1 (empty string) - dto.categoryId:', JSON.stringify(dto1.categoryId));
  const errors1 = await validate(dto1);
  console.log('Test 1 errors:', errors1.map(e => `${e.property}: ${JSON.stringify(e.constraints)}`));
  
  // Test 2: categoryId is null
  const dto2 = plainToInstance(CreateFormationDto, {
    title: 'Test Formation',
    description: 'A test',
    price: 100,
    status: 'DRAFT',
    categoryId: null,
  });
  console.log('\nTest 2 (null) - dto.categoryId:', JSON.stringify(dto2.categoryId));
  const errors2 = await validate(dto2);
  console.log('Test 2 errors:', errors2.map(e => `${e.property}: ${JSON.stringify(e.constraints)}`));

  // Test 3: categoryId is missing
  const dto3 = plainToInstance(CreateFormationDto, {
    title: 'Test Formation',
    description: 'A test',
    price: 100,
    status: 'DRAFT',
  });
  console.log('\nTest 3 (missing) - dto.categoryId:', JSON.stringify(dto3.categoryId));
  const errors3 = await validate(dto3);
  console.log('Test 3 errors:', errors3.map(e => `${e.property}: ${JSON.stringify(e.constraints)}`));
}

main();
