import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index
} from 'typeorm'
import { Category } from '../categories/categories.entity'

@Entity('products')
@Index('idx_search', ['product_name', 'brand'])
export class Product {

  @PrimaryGeneratedColumn()
  product_id: number

  @Index('idx_category')
  @Column()
  category_id: number

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'category_id' })
  category: Category

  @Column({ type: 'varchar', length: 200 })
  product_name: string

  @Column({ type: 'varchar', length: 200, unique: true })
  slug: string

  @Column({ type: 'varchar', length: 255, nullable: true })
  short_description: string

  @Column({ type: 'text', nullable: true })
  full_description: string

  @Index('idx_price')
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  base_price: number

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  sale_price: number

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  cost_price: number

  @Index('idx_brand')
  @Column({ type: 'varchar', length: 100, nullable: true })
  brand: string

  @Column({ type: 'varchar', length: 50, unique: true, nullable: true })
  sku: string

  @Column({ type: 'varchar', length: 50, nullable: true })
  barcode: string

  @Column({ type: 'int', default: 0 })
  stock_quantity: number

  @Column({ type: 'int', default: 5 })
  low_stock_threshold: number

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  weight: number

  @Column({ type: 'varchar', length: 50, nullable: true })
  dimensions: string

  @Column({ type: 'int', default: 12 })
  warranty_months: number

  @Index('idx_featured')
  @Column({ type: 'boolean', default: false })
  is_featured: boolean

  @Index('idx_active')
  @Column({ type: 'boolean', default: true })
  is_active: boolean

  @Column({ type: 'int', default: 0 })
  views_count: number

  @Column({ type: 'int', default: 0 })
  sold_count: number

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  rating_avg: number

  @Column({ type: 'int', default: 0 })
  rating_count: number

  @CreateDateColumn()
  created_at: Date

  @UpdateDateColumn()
  updated_at: Date
}