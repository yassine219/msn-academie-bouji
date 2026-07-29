import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import {
  CreateCenterInfoDto,
  UpdateCenterInfoDto,
  CenterInfoResponseDto,
  CenterInfoPublicResponseDto,
} from './dto';

@Injectable()
export class CenterInfoService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Create center info (singleton - only one record allowed)
   */
  async create(dto: CreateCenterInfoDto): Promise<CenterInfoResponseDto> {
    // Check if center info already exists (singleton pattern)
    const existing = await this.prisma.centerInfo.findFirst();

    if (existing) {
      throw new ConflictException(
        'Center info already exists. Use update instead.',
      );
    }

    const centerInfo = await this.prisma.centerInfo.create({
      data: {
        name: dto.name,
        slogan: dto.slogan,
        aboutText: dto.aboutText,
        missionText: dto.missionText,
        visionText: dto.visionText,
        address: dto.address,
        city: dto.city,
        region: dto.region,
        country: dto.country ?? 'Tunisie',
        postalCode: dto.postalCode,
        phone: dto.phone,
        secondaryPhone: dto.secondaryPhone,
        email: dto.email,
        mapLatitude: dto.mapLatitude ? new Prisma.Decimal(dto.mapLatitude) : null,
        mapLongitude: dto.mapLongitude ? new Prisma.Decimal(dto.mapLongitude) : null,
        logoUrl: dto.logoUrl,
      },
    });

    return CenterInfoResponseDto.fromEntity(centerInfo);
  }

  /**
   * Get center info (admin view with full details)
   */
  async findOne(): Promise<CenterInfoResponseDto> {
    const centerInfo = await this.prisma.centerInfo.findFirst();

    if (!centerInfo) {
      throw new NotFoundException('Center info not found. Please create one first.');
    }

    return CenterInfoResponseDto.fromEntity(centerInfo);
  }

  /**
   * Get center info by ID
   */
  async findById(id: string): Promise<CenterInfoResponseDto> {
    const centerInfo = await this.prisma.centerInfo.findUnique({
      where: { id },
    });

    if (!centerInfo) {
      throw new NotFoundException(`Center info with ID '${id}' not found`);
    }

    return CenterInfoResponseDto.fromEntity(centerInfo);
  }

  /**
   * Get center info (public view)
   */
  async findPublic(): Promise<CenterInfoPublicResponseDto> {
    const centerInfo = await this.prisma.centerInfo.findFirst();

    if (!centerInfo) {
      throw new NotFoundException('Center info not configured');
    }

    return CenterInfoPublicResponseDto.fromEntity(centerInfo);
  }

  /**
   * Update center info
   */
  async update(id: string, dto: UpdateCenterInfoDto): Promise<CenterInfoResponseDto> {
    // Check if exists
    const existing = await this.prisma.centerInfo.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Center info with ID '${id}' not found`);
    }

    // Build update data, converting Decimal fields
    const updateData: Prisma.CenterInfoUpdateInput = {};

    if (dto.name !== undefined) updateData.name = dto.name;
    if (dto.slogan !== undefined) updateData.slogan = dto.slogan;
    if (dto.aboutText !== undefined) updateData.aboutText = dto.aboutText;
    if (dto.missionText !== undefined) updateData.missionText = dto.missionText;
    if (dto.visionText !== undefined) updateData.visionText = dto.visionText;
    if (dto.address !== undefined) updateData.address = dto.address;
    if (dto.city !== undefined) updateData.city = dto.city;
    if (dto.region !== undefined) updateData.region = dto.region;
    if (dto.country !== undefined) updateData.country = dto.country;
    if (dto.postalCode !== undefined) updateData.postalCode = dto.postalCode;
    if (dto.phone !== undefined) updateData.phone = dto.phone;
    if (dto.secondaryPhone !== undefined) updateData.secondaryPhone = dto.secondaryPhone;
    if (dto.email !== undefined) updateData.email = dto.email;
    if (dto.logoUrl !== undefined) updateData.logoUrl = dto.logoUrl;
    
    if (dto.mapLatitude !== undefined) {
      updateData.mapLatitude = dto.mapLatitude !== null 
        ? new Prisma.Decimal(dto.mapLatitude) 
        : null;
    }
    if (dto.mapLongitude !== undefined) {
      updateData.mapLongitude = dto.mapLongitude !== null 
        ? new Prisma.Decimal(dto.mapLongitude) 
        : null;
    }

    const centerInfo = await this.prisma.centerInfo.update({
      where: { id },
      data: updateData,
    });

    return CenterInfoResponseDto.fromEntity(centerInfo);
  }

  /**
   * Delete center info (use with caution)
   */
  async remove(id: string): Promise<void> {
    const existing = await this.prisma.centerInfo.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Center info with ID '${id}' not found`);
    }

    await this.prisma.centerInfo.delete({
      where: { id },
    });
  }

  /**
   * Check if center info exists
   */
  async exists(): Promise<boolean> {
    const count = await this.prisma.centerInfo.count();
    return count > 0;
  }
}
