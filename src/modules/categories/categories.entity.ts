import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  Index
} from 'typeorm'

@Entity('categories')
export class Category {

  @PrimaryGeneratedColumn()
  category_id: number

  @Index("idx_parent")
  @Column({ type: 'int', nullable: true })
  parent_id: number | null

  @ManyToOne(() => Category, (category) => category.children, {
    onDelete: 'SET NULL'
  })
  @JoinColumn({ name: 'parent_id' })
  parent: Category

  @OneToMany(() => Category, (category) => category.parent)
  children: Category[]

  @Column({ type: 'varchar', length: 100, unique: true })
  category_name: string

  @Column({ type: 'varchar', length: 100, unique: true })
  slug: string

  @Column({ type: 'text', nullable: true })
  description: string

  @Column({ type: 'text', nullable: true })
  category_image: string

  @Index("idx_active")
  @Column({ type: 'boolean', default: true })
  is_active: boolean

  @Column({ type: 'int', default: 0 })
  display_order: number

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date
}