import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../../prisma/prisma.service';
import { comparePassword, hashPassword } from '../../shared/utils/hash.util';
import { LoginDto, ChangePasswordDto, AuthUserResponseDto, LoginResponseDto } from './dto';
import { JwtPayload, AuthenticatedUser } from '../../common/types/request.types';
import { MESSAGES } from '../../common/constants/messages.constant';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Validate admin credentials and return user if valid
   */
  async validateAdmin(email: string, password: string) {
    const user = await this.prisma.adminUser.findUnique({
      where: { email: email.toLowerCase() },
      include: { role: true },
    });

    if (!user) {
      return null;
    }

    const isPasswordValid = await comparePassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  /**
   * Authenticate admin and generate JWT token
   */
  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const { email, password } = loginDto;

    const user = await this.validateAdmin(email, password);

    if (!user) {
      throw new UnauthorizedException(MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    if (!user.isActive) {
      throw new UnauthorizedException(MESSAGES.AUTH.ACCOUNT_DEACTIVATED);
    }

    // Update last login timestamp
    await this.prisma.adminUser.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    // Generate JWT token
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role.name,
    };

    const expiresIn = this.configService.get<string>('jwt.expiration', '8h');
    const accessToken = await this.jwtService.signAsync(payload);

    const userResponse = new AuthUserResponseDto({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: {
        id: user.role.id,
        name: user.role.name,
      },
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
    });

    return new LoginResponseDto({
      accessToken,
      expiresIn,
      user: userResponse,
    });
  }

  /**
   * Get current authenticated user profile
   */
  async getProfile(userId: string): Promise<AuthUserResponseDto> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id: userId },
      include: { role: true },
    });

    if (!user) {
      throw new UnauthorizedException(MESSAGES.AUTH.UNAUTHORIZED);
    }

    return new AuthUserResponseDto({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: {
        id: user.role.id,
        name: user.role.name,
      },
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
    });
  }

  /**
   * Change password for authenticated user
   */
  async changePassword(
    userId: string,
    changePasswordDto: ChangePasswordDto,
  ): Promise<{ message: string }> {
    const { currentPassword, newPassword, confirmPassword } = changePasswordDto;

    // Validate passwords match
    if (newPassword !== confirmPassword) {
      throw new BadRequestException('New password and confirm password do not match');
    }

    // Get user with current password hash
    const user = await this.prisma.adminUser.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException(MESSAGES.AUTH.UNAUTHORIZED);
    }

    // Verify current password
    const isCurrentPasswordValid = await comparePassword(currentPassword, user.passwordHash);
    if (!isCurrentPasswordValid) {
      throw new BadRequestException('Current password is incorrect');
    }

    // Hash new password
    const saltRounds = this.configService.get<number>('bcrypt.saltRounds', 12);
    const newPasswordHash = await hashPassword(newPassword, saltRounds);

    // Update password
    await this.prisma.adminUser.update({
      where: { id: userId },
      data: { passwordHash: newPasswordHash },
    });

    return { message: 'Password changed successfully' };
  }

  /**
   * Refresh JWT token (optional - for future use)
   */
  async refreshToken(user: AuthenticatedUser): Promise<{ accessToken: string; expiresIn: string }> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const expiresIn = this.configService.get<string>('jwt.expiration', '8h');
    const accessToken = await this.jwtService.signAsync(payload);

    return { accessToken, expiresIn };
  }

  /**
   * Blacklist a JWT token (logout)
   */
  async blacklistToken(token: string): Promise<void> {
    try {
      const decoded = this.jwtService.decode(token) as any;
      if (!decoded || !decoded.exp) return;

      const expiresAt = new Date(decoded.exp * 1000);
      
      // Check if already blacklisted to avoid unique constraint errors
      const exists = await this.prisma.tokenBlacklist.findUnique({
        where: { token }
      });
      
      if (!exists) {
        await this.prisma.tokenBlacklist.create({
          data: {
            token,
            expiresAt,
          },
        });
      }
    } catch (e) {
      // Ignore invalid tokens on logout
    }
  }

  /**
   * Check if a token is blacklisted
   */
  async isTokenBlacklisted(token: string): Promise<boolean> {
    const count = await this.prisma.tokenBlacklist.count({
      where: { token },
    });
    return count > 0;
  }

  /**
   * Cleanup expired tokens from the blacklist daily
   */
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async cleanupBlacklist(): Promise<void> {
    const { count } = await this.prisma.tokenBlacklist.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(),
        },
      },
    });
    this.logger.log(`Cleaned up ${count} expired tokens from blacklist.`);
  }
}
