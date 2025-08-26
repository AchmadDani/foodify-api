import { Food } from "src/foods/food.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: 'categories'})
export class Category {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true})
    name: string;

    @OneToMany(() => Food, (food) => food.category)
    foods: Food[];

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;
    
    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;





}