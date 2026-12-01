import { BadRequestException, Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FilesService } from './files.service.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { fileFilter } from './helpers/file-filter.helper.js';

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
  @UseInterceptors(FileInterceptor('file', { fileFilter: fileFilter }))
  uploadProductImage(
    @UploadedFile() file: Express.Multer.File
  ) {
    if (!file) {
      throw new BadRequestException('Make sure that the file is an image');
    }

    return {
      fileName: file?.originalname,
    };
  }
}
