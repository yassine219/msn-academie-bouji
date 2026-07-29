import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ContactService } from './contact.service';
import {
  CreateContactDto,
  ContactResponseDto,
  ContactQueryDto,
} from './dto';
import { Public, Roles } from '../../common/decorators';
import { RoleName } from '../../common/constants/roles.constant';

@Controller('contacts')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  // ============================================
  // PUBLIC ENDPOINT
  // ============================================

  /**
   * POST /api/contacts
   * Submit a contact message (public - no authentication)
   * Rate limit: 5 requests per minute
   */
  @Public()
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async submitMessage(
    @Body() dto: CreateContactDto,
  ): Promise<{ success: boolean; message: string }> {
    await this.contactService.createMessage(dto);
    return {
      success: true,
      message: 'Your message has been received. We will contact you soon.',
    };
  }

  // ============================================
  // ADMIN ENDPOINTS (ADMIN+)
  // ============================================

  /**
   * GET /api/contacts
   * List all contact messages (paginated, newest first)
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get()
  async getMessages(
    @Query() query: ContactQueryDto,
  ): Promise<{ data: ContactResponseDto[]; total: number }> {
    return this.contactService.getMessages(query);
  }

  /**
   * GET /api/contacts/:id
   * Get a single contact message by ID
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get(':id')
  async getMessageById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ContactResponseDto> {
    return this.contactService.getMessageById(id);
  }

  /**
   * PATCH /api/contacts/:id/read
   * Mark message as read
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/read')
  async markAsRead(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ContactResponseDto> {
    return this.contactService.markAsRead(id);
  }

  /**
   * PATCH /api/contacts/:id/unread
   * Mark message as unread
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/unread')
  async markAsUnread(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ContactResponseDto> {
    return this.contactService.markAsUnread(id);
  }

  /**
   * DELETE /api/contacts/:id
   * Delete a contact message (hard delete)
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteMessage(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.contactService.deleteMessage(id);
  }
}
