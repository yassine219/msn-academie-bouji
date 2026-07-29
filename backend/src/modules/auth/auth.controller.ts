import {
  Controller,
  Post,
  Get,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, ChangePasswordDto, LoginResponseDto, AuthUserResponseDto } from './dto';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../common/types/request.types';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * POST /api/auth/login
   * Authenticate admin user and return JWT token
   */
  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(loginDto);
  }

  /**
   * GET /api/auth/me
   * Get current authenticated user profile
   */
  @Get('me')
  async getProfile(@CurrentUser() user: AuthenticatedUser): Promise<AuthUserResponseDto> {
    return this.authService.getProfile(user.id);
  }

  /**
   * POST /api/auth/change-password
   * Change password for authenticated user
   */
  @Post('change-password')
  @HttpCode(HttpStatus.OK)
  async changePassword(
    @CurrentUser() user: AuthenticatedUser,
    @Body() changePasswordDto: ChangePasswordDto,
  ): Promise<{ message: string }> {
    return this.authService.changePassword(user.id, changePasswordDto);
  }

  /**
   * POST /api/auth/refresh
   * Refresh JWT token
   */
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refreshToken(
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<{ accessToken: string; expiresIn: string }> {
    return this.authService.refreshToken(user);
  }

  /**
   * POST /api/auth/logout
   * Logout (client-side token removal, server acknowledges)
   */
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(): Promise<{ message: string }> {
    // JWT is stateless, logout is handled client-side
    // This endpoint exists for API completeness
    return { message: 'Logout successful' };
  }
}
