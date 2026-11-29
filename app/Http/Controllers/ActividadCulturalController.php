<?php

namespace App\Http\Controllers;

use App\Models\ActividadCultural;
use Illuminate\Http\Request;

/*
 * Controlador CRUD para la tabla 'actividades_culturales' (INSERT, UPDATE y DELETE).
 */
class ActividadCulturalController extends Controller
{
    private function reglasValidacion(): array
    {
        return [
            'titulo'      => ['required', 'string', 'max:200'],
            'descripcion' => ['required', 'string', 'max:2000'],
            'fecha'       => ['nullable', 'string', 'max:120'],
            'imagen'      => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ];
    }

    private function mensajesValidacion(): array
    {
        return [
            'titulo.required'      => 'El título de la actividad cultural es obligatorio.',
            'descripcion.required' => 'La descripción de la actividad es obligatoria.',
            'imagen.image'         => 'El archivo seleccionado debe ser una imagen válida.',
            'imagen.mimes'         => 'Formatos permitidos de imagen: JPG, JPEG, PNG, WEBP o SVG.',
            'imagen.max'           => 'La imagen no debe superar los 2 MB.',
        ];
    }

    // INSERT INTO actividades_culturales (...)
    public function store(Request $request)
    {
        $datos = $request->validate($this->reglasValidacion(), $this->mensajesValidacion());

        $rutaImagen = $this->guardarImagen($request->file('imagen'), 'actividades');

        $actividad = ActividadCultural::create([
            'titulo'      => $datos['titulo'],
            'descripcion' => $datos['descripcion'],
            'fecha'       => $datos['fecha'] ?? null,
            'imagen'      => $rutaImagen,
        ]);

        return response()->json([
            'ok'       => true,
            'mensaje'  => 'Actividad cultural registrada correctamente.',
            'registro' => $actividad,
        ], 201);
    }

    // UPDATE actividades_culturales SET ... WHERE id = ?
    public function update(Request $request, $id)
    {
        $actividad = ActividadCultural::findOrFail($id);
        $datos = $request->validate($this->reglasValidacion(), $this->mensajesValidacion());

        $rutaImagen = $this->guardarImagen(
            $request->file('imagen'),
            'actividades',
            $actividad->imagen
        );

        $actividad->update([
            'titulo'      => $datos['titulo'],
            'descripcion' => $datos['descripcion'],
            'fecha'       => $datos['fecha'] ?? null,
            'imagen'      => $rutaImagen,
        ]);

        return response()->json([
            'ok'       => true,
            'mensaje'  => 'Actividad cultural actualizada correctamente.',
            'registro' => $actividad,
        ]);
    }

    // DELETE FROM actividades_culturales WHERE id = ?
    public function destroy($id)
    {
        $actividad = ActividadCultural::findOrFail($id);
        $this->eliminarImagenPropia($actividad->imagen);
        $actividad->delete();

        return response()->json([
            'ok'      => true,
            'mensaje' => 'Actividad cultural eliminada correctamente.',
        ]);
    }
}
