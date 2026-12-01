import { BadRequestException } from "@nestjs/common";

export const fileFilter = (
    req: Express.Request,
    file: Express.Multer.File,
    callBack: (error: Error | null, acceptFile: boolean) => void
) => {

    /**
     * La firma del callback es: cb(error, acceptFile)
     * cb(null, true): acepta el archivo y continúa el flujo.
     * cb(null, false): rechaza el archivo silenciosamente (en el controlador file llegará como undefined, sin lanzar un error HTTP por sí solo).
     * cb(new BadRequestException(...), false) rechaza el archivo y corta la petición devolviendo un error al cliente.
     */

    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedMimeTypes.includes(file.mimetype)) {
        return callBack(
            new BadRequestException('Only JPEG, PNG, or WEBP images are allowed.'),
            false
        );
    }

    callBack(null, true);
}