import { AuthGuard, AuthModule } from '@mguay/nestjs-better-auth';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule, PrismaService } from '@todo-monorepo/shared-data-access';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { authModuleAsyncOptions } from './modules/auth/auth-config.factory';
import { UserModule } from './modules/user/user.module';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    PrismaModule,
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    UserModule,
    AuthModule.forRootAsync({
      imports: [PrismaModule],
      useFactory: (prisma: PrismaService) =>
        authModuleAsyncOptions(prisma).useFactory(),
      inject: [PrismaService],
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
