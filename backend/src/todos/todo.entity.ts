import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('todos')
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  descriptions: string;

  @Column({ default: false })
  is_done: boolean;

  @Column()
  user_id: number;

  @ManyToOne(() => User, user => user.todos)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
