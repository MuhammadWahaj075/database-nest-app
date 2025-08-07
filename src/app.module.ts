import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './user/entity/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot(), 
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configServive: ConfigService) => ({
        type: 'postgres',
        host: configServive.get('DB_HOST'),
        port: +configServive.get('DB_PORT'),
        username: configServive.get('DB_USERNAME'),
        password: configServive.get('DB_PASSWORD'),
        database: configServive.get('DB_DATABASE'),
        entities: [User],
        synchronize: true,
      }),
      inject: [ConfigService],
  }), 
  UserModule
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
