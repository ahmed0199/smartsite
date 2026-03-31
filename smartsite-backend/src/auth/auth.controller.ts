import { Controller, Post, Body, Get, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UsersService } from 'src/users/users.service';

@Controller('auth')
export class AuthController {

 constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,  // ← cette ligne manque
  ) {}
  @Post('login')
  login(@Body() body: any) {
    return this.authService.login(body.email, body.password);
  }
  @UseGuards(JwtAuthGuard)
@Get('profile')
getProfile(@Request() req) {
  // req.user contient le payload du JWT décodé par la stratégie
  return req.user; 
}

// Connexion par visage (publique)
@Post('face-login')
async faceLogin(
  @Body('email') email: string,
  @Body('descriptor') descriptor: number[],
) {
  return this.authService.faceLogin(email, descriptor);
}

// Enregistrer son visage (protégée — user connecté)
@UseGuards(JwtAuthGuard)
@Post('face-register')
async faceRegister(
  @Request() req,
  @Body('descriptor') descriptor: number[],
) {
  await this.usersService.saveFaceDescriptor(req.user.userId, descriptor);
  return { message: 'FACE_REGISTERED' };
}
}