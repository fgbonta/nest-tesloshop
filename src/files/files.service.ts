import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class FilesService {

    getStaticProductImage(imageName: string) {
        return imageName;
    }

    uploadProductImage(file: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('Make sure that the file is an image');
        }

        // console.log({ file })
        const secureUrl = `${file.filename}`;

        return {
            secureUrl,
        };
    }
}
