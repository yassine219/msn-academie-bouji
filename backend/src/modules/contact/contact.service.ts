import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  CreateContactDto,
  ContactResponseDto,
  ContactQueryDto,
} from './dto';

@Injectable()
export class ContactService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Create a new contact message (public submission)
   */
  async createMessage(dto: CreateContactDto): Promise<ContactResponseDto> {
    const contact = await this.prisma.contact.create({
      data: {
        fullName: dto.fullName,
        email: dto.email,
        phone: dto.phone,
        subject: dto.subject,
        message: dto.message,
      },
    });

    return ContactResponseDto.fromEntity(contact);
  }

  /**
   * Get all contact messages with filtering and pagination
   */
  async getMessages(
    query: ContactQueryDto,
  ): Promise<{ data: ContactResponseDto[]; total: number }> {
    const where = query.isRead !== undefined ? { isRead: query.isRead } : {};

    const [contacts, total] = await Promise.all([
      this.prisma.contact.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: query.limit,
        skip: query.getOffset(),
      }),
      this.prisma.contact.count({ where }),
    ]);

    return {
      data: ContactResponseDto.fromEntities(contacts),
      total,
    };
  }

  /**
   * Get a single contact message by ID
   */
  async getMessageById(id: string): Promise<ContactResponseDto> {
    const contact = await this.prisma.contact.findUnique({
      where: { id },
    });

    if (!contact) {
      throw new NotFoundException(`Contact message with ID '${id}' not found`);
    }

    return ContactResponseDto.fromEntity(contact);
  }

  /**
   * Mark message as read
   */
  async markAsRead(id: string): Promise<ContactResponseDto> {
    const existing = await this.prisma.contact.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Contact message with ID '${id}' not found`);
    }

    const contact = await this.prisma.contact.update({
      where: { id },
      data: { isRead: true },
    });

    return ContactResponseDto.fromEntity(contact);
  }

  /**
   * Mark message as unread
   */
  async markAsUnread(id: string): Promise<ContactResponseDto> {
    const existing = await this.prisma.contact.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Contact message with ID '${id}' not found`);
    }

    const contact = await this.prisma.contact.update({
      where: { id },
      data: { isRead: false },
    });

    return ContactResponseDto.fromEntity(contact);
  }

  /**
   * Delete a contact message (hard delete)
   */
  async deleteMessage(id: string): Promise<void> {
    const existing = await this.prisma.contact.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Contact message with ID '${id}' not found`);
    }

    await this.prisma.contact.delete({
      where: { id },
    });
  }
}
