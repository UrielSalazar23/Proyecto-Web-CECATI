<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

/*
 * Pruebas integrales de Etapa 6 sobre MySQL:
 * verifica páginas públicas, sesiones, inicio/cierre de sesión, validaciones,
 * almacenamiento de imágenes y operaciones SELECT, INSERT, UPDATE y DELETE.
 */
class SitioYAdminTest extends TestCase
{
    use RefreshDatabase;

    private function crearPngValido(string $nombre = 'imagen_prueba.png'): UploadedFile
    {
        $png1x1 = base64_decode(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
        );
        return UploadedFile::fake()->createWithContent($nombre, $png1x1);
    }

    public function test_flujo_completo_mysql_paginas_sesiones_y_crud(): void
    {
        // Carga datos semilla iniciales y el usuario administrador
        $this->seed(DatabaseSeeder::class);

        // 1. Páginas públicas cargan registros desde MySQL sin requerir sesión
        $this->get('/')->assertStatus(200)->assertSee('Actividad cultural de ejemplo 1');
        $this->get('/especialidades')->assertStatus(200)->assertSee('Auxiliar de Enfermería');
        $this->get('/cursos')->assertStatus(200)->assertSee('Curso de ejemplo 1 (Enfermería)');

        // Filtro de cursos por especialidad y detalle en JSON
        $espEnfermeria = \App\Models\Especialidad::where('nombre', 'Auxiliar de Enfermería')->firstOrFail();
        $this->get('/cursos?especialidad=' . $espEnfermeria->id)
            ->assertStatus(200)
            ->assertSee('Cursos: Auxiliar de Enfermería');

        $primerCurso = \App\Models\Curso::firstOrFail();
        $this->getJson('/cursos/' . $primerCurso->id)
            ->assertStatus(200)
            ->assertJsonPath('ok', true)
            ->assertJsonPath('curso.nombre', $primerCurso->nombre);

        // 2. Restricción de acceso al administrador sin sesión activa
        $this->get('/administrador')->assertRedirect('/login');
        $this->postJson('/admin/especialidades', ['nombre' => 'Intruso', 'descripcion' => 'X'])
            ->assertStatus(401);

        // 3. Inicio de sesión fallido conserva correo y rechaza acceso
        $this->from('/login')->post('/login', [
            'correo'   => 'admin@cecati59.edu.mx',
            'password' => 'clave_incorrecta',
        ])->assertRedirect('/login')->assertSessionHasErrors('credenciales');

        // 4. Inicio de sesión válido crea sesión y permite entrar al administrador
        $this->post('/login', [
            'correo'   => 'admin@cecati59.edu.mx',
            'password' => 'admin123',
        ])->assertRedirect('/administrador');

        $this->get('/administrador')->assertStatus(200)->assertSee('Administrador CECATI 59');

        // 5. Validación de campos obligatorios (422)
        $this->postJson('/admin/especialidades', ['nombre' => '', 'descripcion' => ''])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['nombre', 'descripcion']);

        // 6. INSERT y almacenamiento de imagen en Especialidad, Curso y Actividad Cultural
        $resEsp = $this->post('/admin/especialidades', [
            'nombre'      => 'Informática Aplicada',
            'descripcion' => 'Capacitación en herramientas digitales.',
            'imagen'      => $this->crearPngValido('esp.png'),
        ], ['Accept' => 'application/json'])->assertStatus(201);

        $nuevaEspId = $resEsp->json('registro.id');
        $rutaImgEsp = $resEsp->json('registro.imagen');
        $this->assertFileExists(public_path($rutaImgEsp));

        // Especialidad recién creada sin cursos muestra mensaje informativo en /cursos?especialidad=ID
        $this->get('/cursos?especialidad=' . $nuevaEspId)
            ->assertStatus(200)
            ->assertSee('aún no tiene cursos registrados');

        $resCurso = $this->post('/admin/cursos', [
            'especialidad_id'  => $nuevaEspId,
            'nombre'           => 'Ofimática Básica',
            'descripcion'      => 'Procesador de textos y hojas de cálculo.',
            'modalidad'        => 'Presencial',
            'instructor'       => 'Ing. Pérez',
            'fecha_inicio'     => '10 de marzo',
            'duracion'         => '60 horas',
            'costo'            => '$600.00',
            'que_aprendera'    => 'Documentos profesionales.',
            'que_se_realizara' => 'Prácticas en laboratorio.',
            'imagen'           => $this->crearPngValido('curso.png'),
        ], ['Accept' => 'application/json'])->assertStatus(201);

        $nuevoCursoId = $resCurso->json('registro.id');

        $resAct = $this->post('/admin/actividades', [
            'titulo'      => 'Muestra Gastronómica',
            'descripcion' => 'Exposición anual del plantel.',
            'fecha'       => 'Noviembre',
            'imagen'      => $this->crearPngValido('act.png'),
        ], ['Accept' => 'application/json'])->assertStatus(201);

        $nuevaActId = $resAct->json('registro.id');

        // 7. UPDATE de registros en MySQL
        $this->putJson('/admin/especialidades/' . $nuevaEspId, [
            'nombre'      => 'Informática y Ofimática',
            'descripcion' => 'Descripción actualizada.',
        ])->assertStatus(200)->assertJsonPath('registro.nombre', 'Informática y Ofimática');

        $this->putJson('/admin/cursos/' . $nuevoCursoId, [
            'especialidad_id'  => $nuevaEspId,
            'nombre'           => 'Ofimática Intermedia',
            'descripcion'      => 'Descripción actualizada.',
            'modalidad'        => 'Mixta',
            'instructor'       => 'Ing. Pérez',
            'fecha_inicio'     => '15 de marzo',
            'duracion'         => '80 horas',
            'costo'            => '$750.00',
            'que_aprendera'    => 'Tablas dinámicas.',
            'que_se_realizara' => 'Proyecto integrador.',
        ])->assertStatus(200)->assertJsonPath('registro.nombre', 'Ofimática Intermedia');

        $this->putJson('/admin/actividades/' . $nuevaActId, [
            'titulo'      => 'Muestra Cultural y Gastronómica',
            'descripcion' => 'Evento abierto a la comunidad.',
            'fecha'       => '28 de noviembre',
        ])->assertStatus(200)->assertJsonPath('registro.titulo', 'Muestra Cultural y Gastronómica');

        // 8. Integridad relacional: impide DELETE de especialidad con cursos asociados (409)
        $this->deleteJson('/admin/especialidades/' . $nuevaEspId)
            ->assertStatus(409);

        // 9. DELETE de curso, luego de especialidad (ya sin cursos) y de actividad cultural
        $this->deleteJson('/admin/cursos/' . $nuevoCursoId)->assertStatus(200);
        $this->deleteJson('/admin/especialidades/' . $nuevaEspId)->assertStatus(200);
        $this->deleteJson('/admin/actividades/' . $nuevaActId)->assertStatus(200);

        // Comprueba que la imagen subida también se eliminó del disco
        $this->assertFileDoesNotExist(public_path($rutaImgEsp));

        // 10. Cierre de sesión invalida el acceso al administrador
        $this->post('/logout')->assertRedirect('/login');
        $this->get('/administrador')->assertRedirect('/login');
    }
}
