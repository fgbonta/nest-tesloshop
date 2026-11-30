import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, type Relation } from "typeorm";

import { Product } from "./product.entity.js";

@Entity({ name: 'product_images' })
export class ProductImage {

    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({
        type: 'text',
    })
    url: string;

    // relations
    @ManyToOne(
        () => Product,
        (product) => product.images,
        { onDelete: 'CASCADE' }
    )
    product: Relation<Product>;
}