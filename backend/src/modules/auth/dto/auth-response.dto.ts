import { Exclude, Expose } from 'class-transformer';

/**
 * Response DTO for authenticated user
 */
export class AuthUserResponseDto {
  @Expose()
  id: string;

  @Expose()
  email: string;

  @Expose()
  firstName: string;

  @Expose()
  lastName: string;

  @Expose()
  role: {
    id: string;
    name: string;
  };

  @Expose()
  isActive: boolean;

  @Expose()
  lastLoginAt: Date | null;

  @Expose()
  createdAt: Date;

  @Exclude()
  passwordHash: never;

  constructor(partial: Partial<AuthUserResponseDto>) {
    Object.assign(this, partial);
  }
}

/**
 * Response DTO for login
 */
export class LoginResponseDto {
  @Expose()
  accessToken: string;

  @Expose()
  expiresIn: string;

  @Expose()
  user: AuthUserResponseDto;

  constructor(partial: Partial<LoginResponseDto>) {
    Object.assign(this, partial);
  }
}
