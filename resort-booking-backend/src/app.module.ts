import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingsModule } from './bookings/bookings.module';
import { Booking } from './bookings/booking.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'mongodb',
        url: process.env.MONGO_URI,
        database: 'resortdb',
        synchronize: true,
        useUnifiedTopology: true,
        entities: [Booking],
      }),
    }),
    BookingsModule,
  ],
})
export class AppModule {}
