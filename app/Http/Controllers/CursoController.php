<?php

namespace App\Http\Controllers;

use App\Models\Curso;
use Illuminate\Http\Request;

/*
 * Controlador CRUD para la tabla 'cursos' (INSERT, UPDATE y DELETE).
 */
class CursoController extends Controller
{
    private function reglasValidacion(): array
    {
        return [
            'especialidad_id'  => ['required', 'exists:especialidades,id'],
            'nombre'           => ['required', 'string', 'max:200'],
            'descripcion'      => ['nullable', 'string', 'max:2000'],
            'modalidad'        => ['required', 'string', 'max:100'],
            'instructor'       => ['required', 'string', 'max:150'],
            'fecha_inicio'     => ['required', 'string', 'max:100'],
            'duracion'         => ['required', 'string', 'max:100'],
            'costo'            => ['required', 'string', 'max:100'],
            'que_aprendera'    => ['nullable', 'string', 'max:3000'],
            'que_se_realizara' => ['nullable', 'string', 'max:3000'],
            'imagen'           => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ];
    }

    private function mensajesValidacion(): array
    {
        return [
            'especialidad_id.required' => 'Debes seleccionar una especialidad.',
            'especialidad_id.exists'   => 'La especialidad seleccionada no existe en la base de datos.',
            'nombre.required'          => 'El nombre del curso es obligatorio.',
            'modalidad.required'       => 'La modalidad es obligatoria.',
            'instructor.required'      => 'El nombre del instructor es obligatorio.',
            'fecha_inicio.required'    => 'La fecha de inicio es obligatoria.',
            'duracion.required'        => 'La duración del curso es obligatoria.',
            'costo.required'           => 'El costo del curso es obligatorio.',
            'imagen.image'             => 'El archivo seleccionado debe ser una imagen válida.',
            'imagen.mimes'             => 'Formatos permitidos de imagen: JPG, JPEG, PNG, WEBP o SVG.',
            'imagen.max'               => 'La imagen no debe superar los 2 MB.',
        ];
    }

    // INSERT INTO cursos (...)
    public function store(Request $request)
    {
        $datos = $request->validate($this->reglasValidacion(), $this->mensajesValidacion());

        $datos['imagen'] = $this->guardarImagen($request->file('imagen'), 'cursos');

        $curso = Curso::create($datos);
        $curso->load('especialidad');

        return response()->json([
            'ok'       => true,
            'mensaje'  => 'Curso registrado correctamente.',
            'registro' => $curso,
        ], 201);
    }

    // UPDATE cursos SET ... WHERE id = ?
    public function update(Request $request, $id)
    {
        $curso = Curso::findOrFail($id);
        $datos = $request->validate($this->reglasValidacion(), $this->mensajesValidacion());

        $datos['imagen'] = $this->guardarImagen(
            $request->file('imagen'),
            'cursos',
            $curso->imagen
        );

        $curso->update($datos);
        $curso->load('especialidad');

        return response()->json([
            'ok'       => true,
            'mensaje'  => 'Curso actualizado correctamente.',
            'registro' => $curso,
        ]);
    }

    // DELETE FROM cursos WHERE id = ?
    public function destroy($id)
    {
        $curso = Curso::findOrFail($id);
        $this->eliminarImagenPropia($curso->imagen);
        $curso->delete();

        return response()->json([
            'ok'      => true,
            'mensaje' => 'Curso eliminado correctamente.',
        ]);
    }
}
