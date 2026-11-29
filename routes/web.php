<?php

use App\Http\Controllers\ActividadCulturalController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CursoController;
use App\Http\Controllers\EspecialidadController;
use App\Http\Controllers\SitioController;
use Illuminate\Support\Facades\Route;

/*
 * Definición de rutas web del sitio escolar CECATI 59.
 */

// 1. Páginas públicas (accesibles sin iniciar sesión)
Route::get('/', [SitioController::class, 'inicio'])->name('inicio');
Route::get('/especialidades', [SitioController::class, 'especialidades'])->name('especialidades');
Route::get('/cursos', [SitioController::class, 'cursos'])->name('cursos');
Route::get('/cursos/{id}', [SitioController::class, 'detalleCurso'])
    ->whereNumber('id')
    ->name('cursos.detalle');

// Redirecciones compatibles con los nombres originales .html en caso de enlaces guardados
Route::redirect('/index.html', '/');
Route::redirect('/especialidades.html', '/especialidades');
Route::redirect('/cursos.html', '/cursos');
Route::redirect('/administrador.html', '/administrador');

// 2. Inicio y cierre de sesión del administrador
Route::get('/login', [AuthController::class, 'mostrarLogin'])->name('login');
Route::post('/login', [AuthController::class, 'iniciarSesion'])->name('login.post');
Route::post('/logout', [AuthController::class, 'cerrarSesion'])->name('logout');

// 3. Panel de administración y operaciones CRUD protegidas por sesión
Route::middleware('admin.sesion')->group(function () {
    Route::get('/administrador', [AdminController::class, 'index'])->name('administrador');

    // CRUD Especialidades
    Route::post('/admin/especialidades', [EspecialidadController::class, 'store'])->name('admin.especialidades.store');
    Route::put('/admin/especialidades/{id}', [EspecialidadController::class, 'update'])->name('admin.especialidades.update');
    Route::delete('/admin/especialidades/{id}', [EspecialidadController::class, 'destroy'])->name('admin.especialidades.destroy');

    // CRUD Cursos
    Route::post('/admin/cursos', [CursoController::class, 'store'])->name('admin.cursos.store');
    Route::put('/admin/cursos/{id}', [CursoController::class, 'update'])->name('admin.cursos.update');
    Route::delete('/admin/cursos/{id}', [CursoController::class, 'destroy'])->name('admin.cursos.destroy');

    // CRUD Actividades Culturales
    Route::post('/admin/actividades', [ActividadCulturalController::class, 'store'])->name('admin.actividades.store');
    Route::put('/admin/actividades/{id}', [ActividadCulturalController::class, 'update'])->name('admin.actividades.update');
    Route::delete('/admin/actividades/{id}', [ActividadCulturalController::class, 'destroy'])->name('admin.actividades.destroy');
});
