<?php

namespace App\Http\Controllers;

use App\Models\ActividadCultural;
use App\Models\Curso;
use App\Models\Especialidad;
use Illuminate\Http\Request;

/*
 * Controlador para las páginas públicas del sitio (Inicio, Especialidades y Cursos).
 * Ejecuta consultas SELECT sobre MySQL mediante Eloquent (equivalente a SELECT * FROM ... en PHP tradicional).
 */
class SitioController extends Controller
{
    // Página 1: Inicio - consulta actividades culturales desde MySQL
    public function inicio()
    {
        // Equivalente a: SELECT * FROM actividades_culturales ORDER BY id DESC
        $actividades = ActividadCultural::orderBy('id', 'desc')->get();

        return view('inicio', compact('actividades'));
    }

    // Página 2: Especialidades - consulta especialidades y la cantidad de cursos de cada una
    public function especialidades()
    {
        // Equivalente a: SELECT e.*, COUNT(c.id) AS cursos_count FROM especialidades e LEFT JOIN cursos c ...
        $especialidades = Especialidad::withCount('cursos')->orderBy('id', 'asc')->get();

        return view('especialidades', compact('especialidades'));
    }

    // Página 3: Cursos - consulta todos los cursos o filtra por especialidad_id si se recibe en la URL
    public function cursos(Request $request)
    {
        $especialidadActual = null;
        $avisoFiltro = null;

        if ($request->filled('especialidad')) {
            $especialidadActual = Especialidad::find($request->query('especialidad'));

            if ($especialidadActual) {
                // Equivalente a: SELECT * FROM cursos WHERE especialidad_id = ? ORDER BY id ASC
                $cursos = Curso::with('especialidad')
                    ->where('especialidad_id', $especialidadActual->id)
                    ->orderBy('id', 'asc')
                    ->get();
            } else {
                $avisoFiltro = 'No se encontró la especialidad solicitada. Se muestran todos los cursos.';
                $cursos = Curso::with('especialidad')->orderBy('id', 'asc')->get();
            }
        } else {
            // Equivalente a: SELECT * FROM cursos ORDER BY id ASC
            $cursos = Curso::with('especialidad')->orderBy('id', 'asc')->get();
        }

        return view('cursos', compact('cursos', 'especialidadActual', 'avisoFiltro'));
    }

    // Respuesta JSON para el modal "Más información" de un curso específico
    public function detalleCurso($id)
    {
        // Equivalente a: SELECT * FROM cursos WHERE id = ? LIMIT 1
        $curso = Curso::with('especialidad')->findOrFail($id);

        return response()->json([
            'ok'    => true,
            'curso' => [
                'id'               => $curso->id,
                'nombre'           => $curso->nombre,
                'especialidad'     => $curso->especialidad ? $curso->especialidad->nombre : '',
                'descripcion'      => $curso->descripcion,
                'que_aprendera'    => $curso->que_aprendera,
                'que_se_realizara' => $curso->que_se_realizara,
            ],
        ]);
    }
}
