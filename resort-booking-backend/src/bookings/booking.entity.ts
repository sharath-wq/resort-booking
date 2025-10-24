import { Entity, ObjectIdColumn, ObjectId, Column, CreateDateColumn } from 'typeorm';

@Entity('bookings')
export class Booking {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  checkInDate: Date;

  @Column()
  checkOutDate: Date;

  @Column()
  guests: number;

  @Column()
  roomType: string;

  @CreateDateColumn()
  createdAt: Date;
}
