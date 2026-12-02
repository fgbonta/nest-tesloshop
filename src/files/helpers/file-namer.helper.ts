import { v4 as uuid } from 'uuid';

export const fileNamer = (
    req: Express.Request,
    file: Express.Multer.File,
    callBack: (error: Error | null, filename: string) => void
) => {

    const fileExtension = file.mimetype.split('/')[1];

    const fileName = `${uuid()}.${fileExtension}`;

    callBack(null, fileName);

}