import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Category } from '../categories/category.entity';

@Entity({ name: 'foods' })
export class Food {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column()
  recipe_code: string; // kode internal

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  @ManyToOne(() => Category, (cat) => cat.foods, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @Column()
  category_id: string;

  @Index()
  @Column()
  food_name: string;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  price: string; // simpan sebagai string dari PG numeric

  @Column({ nullable: true })
  image_filename?: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
