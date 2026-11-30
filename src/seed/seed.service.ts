import { Injectable } from '@nestjs/common';

import { ProductsService } from '../products/products.service.js';
import { initialData } from './data/seed-data.js';

@Injectable()
export class SeedService {

  constructor(
    private readonly productService: ProductsService,
  ) { }

  async runSeed() {
    await this.insertNewProducts();
    return 'SEED EXECUTED';
  }

  private async insertNewProducts() {
    await this.productService.deleteAllProducts();

    const products = initialData.products;

    const promises: any[] = [];

    products.forEach(product => {
      promises.push(this.productService.create(product));
    });

    await Promise.all(promises);

    return true;
  }
}
