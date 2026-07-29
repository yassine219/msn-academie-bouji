import {
  Controller,
  Get,
  Patch,
  Delete,
  Param,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ContactService } from '../../modules/contact/contact.service';
import {
  ContactResponseDto,
  ContactQueryDto,
} from '../../modules/contact/dto';
import { AdminAuthGuard, AdminRolesGuard } from '../guards';
import { AdminAuditInterceptor } from '../interceptors';
import { AdminRoles } from '../decorators';
import { RoleName } from '../../common/constants/roles.constant';

/**
 * Admin Contacts Controller
 * 
 * Provides admin-only operations for managing contact messages.
 * All routes are under /api/admin/contacts and require ADMIN or SUPER_ADMIN role.
 * 
 * Security (D5.1):
 * - Rate limited: 30 req/min/IP
 * - Audit logged: All actions captured
 * - Role protected: ADMIN/SUPER_ADMIN only
 * 
 * This controller orchestrates calls to the existing ContactService
 * without duplicating business logic.
 * 
 * Note: Contact creation is handled via the public /api/contacts endpoint.
 */
@Controller('admin/contacts')
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@UseInterceptors(AdminAuditInterceptor)
@Throttle({ default: { limit: 30, ttl: 60000 } })
export class AdminContactsController {
  constructor(private readonly contactService: ContactService) {}

  /**
   * GET /api/admin/contacts
   * Returns all contact messages with pagination
   */
  @Get()
  async getMessages(
    @Query() query: ContactQueryDto,
  ): Promise<{ data: ContactResponseDto[]; total: number }> {
    return this.contactService.getMessages(query);
  }

  /**
   * GET /api/admin/contacts/:id
   * Returns a single contact message by ID
   */
  @Get(':id')
  async getMessageById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ContactResponseDto> {
    return this.contactService.getMessageById(id);
  }

  /**
   * PATCH /api/admin/contacts/:id/read
   * Marks message as read
   */
  @Patch(':id/read')
  async markAsRead(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ContactResponseDto> {
    return this.contactService.markAsRead(id);
  }

  /**
   * PATCH /api/admin/contacts/:id/unread
   * Marks message as unread
   */
  @Patch(':id/unread')
  async markAsUnread(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ContactResponseDto> {
    return this.contactService.markAsUnread(id);
  }

  /**
   * DELETE /api/admin/contacts/:id
   * Deletes a contact message (SUPER_ADMIN only)
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteMessage(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.contactService.deleteMessage(id);
  }
}
