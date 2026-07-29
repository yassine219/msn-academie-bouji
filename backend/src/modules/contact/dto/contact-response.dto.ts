import { Contact } from '@prisma/client';

export class ContactResponseDto {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  isRead: boolean;
  createdAt: Date;

  constructor(contact: Contact) {
    this.id = contact.id;
    this.fullName = contact.fullName;
    this.email = contact.email;
    this.phone = contact.phone;
    this.subject = contact.subject;
    this.message = contact.message;
    this.isRead = contact.isRead;
    this.createdAt = contact.createdAt;
  }

  static fromEntity(contact: Contact): ContactResponseDto {
    return new ContactResponseDto(contact);
  }

  static fromEntities(contacts: Contact[]): ContactResponseDto[] {
    return contacts.map((c) => ContactResponseDto.fromEntity(c));
  }
}
