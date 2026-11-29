<?php

namespace App\Http\Controllers;

use App\Models\Especialidad;
use Illuminate\Http\Request;

/*
 * Controlador CRUD para la tabla 'especialidades' (INSERT, UPDATE y DELETE).
 */
class EspecialidadController extends Controller
{
    private function reglasValidacion(): array
    {
        return [
            'nombre'      => ['required', 'string', 'max:150'],
            'descripcion' => ['required', 'string', 'max:2000'],
            'imagen'      => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ];
    }

    private function mensajesValidacion(): array
    {
        return [
            'nombre.required'      => 'El nombre de la especialidad es obligatorio.',
            'nombre.max'           => 'El nombre no debe exceder 150 caracteres.',
            'descripcion.required' => 'La descripción breve es obligatoria.',
            'imagen.image'         => 'El archivo seleccionado debe ser una imagen válida.',
            'imagen.mimes'         => 'Formatos permitidos de imagen: JPG, JPEG, PNG, WEBP o SVG.',
            'imagen.max'           => 'La imagen no debe superar los 2 MB.',
        ];
    }

    // INSERT INTO especialidades (...)
    public function store(Request $request)
    {
        $datos = $request->validate($this->reglasValidacion(), $this->mensajesValidacion());

        $rutaImagen = $this->guardarImagen($request->file('imagen'), 'especialidades');

        $especialidad = Especialidad::create([
            'nombre'      => $datos['nombre'],
            'descripcion' => $datos['descripcion'],
            'imagen'      => $rutaImagen,
        ]);
        $especialidad->loadCount('cursos');

        return response()->json([
            'ok'       => true,
            'mensaje'  => 'Especialidad registrada correctamente.',
            'registro' => $especialidad,
        ], 201);
    }

    // UPDATE especialidades SET ... WHERE id = ?
    public function update(Request $request, $id)
    {
        $especialidad = Especialidad::findOrFail($id);
        $datos = $request->validate($this->reglasValidacion(), $this->mensajesValidacion());

        $rutaImagen = $this->guardarImagen(
            $request->file('imagen'),
            'especialidades',
            $especialidad->imagen
        );

        $especialidad->update([
            'nombre'      => $datos['nombre'],
            'descripcion' => $datos['descripcion'],
            'imagen'      => $rutaImagen,
        ]);
        $especialidad->loadCount('cursos');

        return response()->json([
            'ok'       => true,
            'mensaje'  => 'Especialidad actualizada correctamente.',
            'registro' => $especialidad,
        ]);
    }

    // DELETE FROM especialidades WHERE id = ? (protegiendo integridad referencial con cursos)
    public function destroy($id)
    {
        $especialidad = Especialidad::withCount('cursos')->findOrFail($id);

        if ($especialidad->cursos_count > 0) {
            return response()->json([
                'ok'      => false,
                'mensaje' => "No se puede eliminar \"{$especialidad->nombre}\" porque todavía tiene {$especialidad->cursos_count} curso(s) asociado(s). Elimina o reasigna primero sus cursos.",
            ], 409);
        }

        $this->eliminarImagenPropia($especialidad->imagen);
        $especialidad->delete();

        return response()->json([
            'ok'      => true,
            'mensaje' => 'Especialidad eliminada correctamente.',
        ]);
    }
}
