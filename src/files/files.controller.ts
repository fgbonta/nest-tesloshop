import { Controller, Get, Param, Post, Res, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { diskStorage } from 'multer';

import { FilesService } from './files.service.js';
import { fileFilter, fileNamer } from './helpers/index.js';

@Controller('files')
export class FilesController {

  constructor(private readonly filesService: FilesService) { }

  /**
   * @UseInterceptor: se coloca sobre el método uploadProductImage para que primero se lea y procese el archivo de la petición, y recién después se ejecute tu función con el archivo ya listo en file
   * FileInterceptor: es un interceptor listo que busca en la petición entrante (con formato multipart/form-data) un campo llamado 'file'
   * Extrae ese archivo, lo procesa según la configuración de Multer (en memoria o en disco) y lo adjunta al objeto de la petición
   * Permite que luego puedas recibirlo en tu método usando el decorador @UploadedFile()
   * fileFilter es una función de validación personalizada utilizada por Multer (el middleware de carga de archivos) para decidir si aceptar o rechazar un archivo cargado. Se ejecuta antes de que el archivo sea procesado o almacenado. 
  */

  @Post('product')
  @UseInterceptors(FileInterceptor('file', {
    fileFilter: fileFilter,
    storage: diskStorage({
      destination: './static/products',
      filename: fileNamer
    }),
  }))
  uploadProductImage(
    @UploadedFile() file: Express.Multer.File
  ) {
    return this.filesService.uploadProductImage(file);
  }

  @Get('/product/:imageName')
  findProductImage(
    @Res() res: Response,
    @Param('imageName') imageName: string
  ) {
    const path = this.filesService.getStaticProductImage(imageName);
    return res.sendFile(path);
  }
}
