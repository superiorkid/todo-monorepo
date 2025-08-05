import { Session, type UserSession } from '@mguay/nestjs-better-auth';
import { Controller, Get } from '@nestjs/common';

@Controller('users')
export class UserController {
  @Get('me')
  async getProfile(@Session() session: UserSession) {
    return { user: session.user };
  }
}
