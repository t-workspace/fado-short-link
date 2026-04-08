import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('links')
export class LinkEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  short: string;

  @Column('text')
  long: string;
}
