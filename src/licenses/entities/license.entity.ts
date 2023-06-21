import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity()
export class License {
  @PrimaryColumn()
  key: string;

  @Column()
  email: string;

  @Column({ default: false })
  isStudentDiscount: boolean;

  @Column()
  dateOfPurchase: Date;

  @Column({ nullable: true })
  country: string;
}
