import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';
import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class FilesService {

    constructor(
        private readonly configService: ConfigService,
    ) { }

    getStaticProductImage(imageName: string) {
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = dirname(__filename);

        const path = join(__dirname, '../../static/products', imageName);

        if (!existsSync(path)) {
            throw new BadRequestException(`No product found with image ${imageName}`);
        }

        return path;
    }

    uploadProductImage(file: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('Make sure that the file is an image');
        }

        // console.log({ file })
        const hostPort = this.configService.get<string>('PORT')!;
        const hostApi = this.configService.get<string>('HOST_API')!;

        const secureUrl = `${hostApi.replace(':port', hostPort)}/files/product/${file.filename}`;

        return {
            secureUrl,
        };
    }
}
