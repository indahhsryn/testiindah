import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: any) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: any) {
    return this.authService.login(dto);
  }

  // 🔥 BONUS: ambil user yang sedang login
  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@Req() req) {
    return {
      id: req.user.id,
      email: req.user.email,
    };
  }
}
