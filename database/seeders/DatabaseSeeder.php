<?php

namespace Database\Seeders;

use App\Models\ActividadCultural;
use App\Models\Curso;
use App\Models\Especialidad;
use App\Models\Usuario;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/*
 * Seeder inicial de la base de datos.
 * Registra el usuario administrador y migra los datos institucionales base
 * que anteriormente se encontraban estáticos en datos-demo.js.
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $imgProvisional = 'assets/images/placeholder.svg';
        $pendiente = 'Por definir';

        // 1. Usuario administrador inicial (INSERT INTO usuarios ...)
        Usuario::updateOrCreate(
            ['correo' => 'admin@cecati59.edu.mx'],
            [
                'nombre'   => 'Administrador CECATI 59',
                'password' => Hash::make('admin123'),
                'rol'      => 'admin',
            ]
        );

        // 2. Especialidades institucionales (INSERT INTO especialidades ...)
        $nombresEspecialidades = [
            'Auxiliar de Enfermería',
            'Auxiliar de Optometría',
            'Estilismo y Bienestar Personal',
            'Cuidados Cosmetológicos Faciales y Corporales',
        ];

        $especialidadesCreadas = [];
        foreach ($nombresEspecialidades as $nombre) {
            $especialidadesCreadas[$nombre] = Especialidad::firstOrCreate(
                ['nombre' => $nombre],
                [
                    'descripcion' => 'Descripción por definir.',
                    'imagen'      => $imgProvisional,
                ]
            );
        }

        // 3. Cursos iniciales asociados a su especialidad (INSERT INTO cursos ...)
        $cursosIniciales = [
            ['esp' => 'Auxiliar de Enfermería', 'nombre' => 'Curso de ejemplo 1 (Enfermería)'],
            ['esp' => 'Auxiliar de Enfermería', 'nombre' => 'Curso de ejemplo 2 con un título largo para probar el diseño de la tarjeta'],
            ['esp' => 'Auxiliar de Optometría', 'nombre' => 'Curso de ejemplo 3 (Optometría)'],
            ['esp' => 'Auxiliar de Optometría', 'nombre' => 'Curso de ejemplo 4 (Optometría)'],
            ['esp' => 'Estilismo y Bienestar Personal', 'nombre' => 'Curso de ejemplo 5 (Estilismo)'],
            ['esp' => 'Estilismo y Bienestar Personal', 'nombre' => 'Curso de ejemplo 6 (Estilismo)'],
            ['esp' => 'Cuidados Cosmetológicos Faciales y Corporales', 'nombre' => 'Curso de ejemplo 7 (Cosmetología)'],
            ['esp' => 'Cuidados Cosmetológicos Faciales y Corporales', 'nombre' => 'Curso de ejemplo 8 (Cosmetología)'],
        ];

        foreach ($cursosIniciales as $item) {
            $esp = $especialidadesCreadas[$item['esp']];
            Curso::firstOrCreate(
                [
                    'especialidad_id' => $esp->id,
                    'nombre'          => $item['nombre'],
                ],
                [
                    'descripcion'      => 'Descripción por definir.',
                    'imagen'           => $imgProvisional,
                    'modalidad'        => $pendiente,
                    'instructor'       => $pendiente,
                    'fecha_inicio'     => $pendiente,
                    'duracion'         => $pendiente,
                    'costo'            => $pendiente,
                    'que_aprendera'    => 'Contenido por definir.',
                    'que_se_realizara' => 'Contenido por definir.',
                ]
            );
        }

        // 4. Actividades culturales iniciales (INSERT INTO actividades_culturales ...)
        $actividadesIniciales = [
            'Actividad cultural de ejemplo 1',
            'Actividad cultural de ejemplo 2',
            'Actividad cultural de ejemplo 3',
        ];

        foreach ($actividadesIniciales as $titulo) {
            ActividadCultural::firstOrCreate(
                ['titulo' => $titulo],
                [
                    'descripcion' => 'Descripción breve por definir.',
                    'imagen'      => $imgProvisional,
                    'fecha'       => 'Fecha por definir',
                ]
            );
        }
    }
}
