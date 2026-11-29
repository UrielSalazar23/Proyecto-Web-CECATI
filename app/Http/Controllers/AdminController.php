<?php

namespace App\Http\Controllers;

use App\Models\ActividadCultural;
use App\Models\Curso;
use App\Models\Especialidad;

/*
 * Controlador principal del Panel de Administración.
 * Recupera mediante consultas SELECT los registros actuales de las tres tablas
 * para mostrarlos en las tablas administrativas y formularios modales.
 */
class AdminController extends Controller
{
    public function index()
    {
        $especialidades = Especialidad::withCount('cursos')->orderBy('id', 'asc')->get();
        $cursos = Curso::with('especialidad')->orderBy('id', 'asc')->get();
        $actividades = ActividadCultural::orderBy('id', 'desc')->get();

        return view('administrador', compact('especialidades', 'cursos', 'actividades'));
    }
}
