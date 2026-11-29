<?php

namespace App\Http\Controllers;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

/*
 * Controlador base con funciones compartidas para almacenar y reemplazar imágenes
 * mediante el sistema de archivos de Laravel (Storage::disk('public')), evitando duplicar código.
 */
abstract class Controller
{
    protected const IMAGEN_PROVISIONAL = 'assets/images/placeholder.svg';

    // Guarda una imagen subida en public/storage/{carpeta} y devuelve la ruta relativa para MySQL
    protected function guardarImagen(?UploadedFile $archivo, string $carpeta, ?string $rutaActual = null): string
    {
        if (!$archivo) {
            return $rutaActual ?: self::IMAGEN_PROVISIONAL;
        }

        // Si ya tenía una imagen propia subida anteriormente, se elimina del almacenamiento
        $this->eliminarImagenPropia($rutaActual);

        $rutaRelativaDisco = $archivo->store($carpeta, 'public');
        return 'storage/' . $rutaRelativaDisco;
    }

    // Elimina del disco únicamente archivos subidos a storage/, conservando la imagen provisional
    protected function eliminarImagenPropia(?string $ruta): void
    {
        if ($ruta && str_starts_with($ruta, 'storage/')) {
            $rutaDisco = substr($ruta, strlen('storage/'));
            Storage::disk('public')->delete($rutaDisco);
        }
    }
}
