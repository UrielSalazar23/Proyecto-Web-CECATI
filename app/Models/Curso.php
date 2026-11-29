<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/*
 * Modelo Eloquent para la tabla 'cursos'.
 * Relación: Cada curso pertenece a una sola especialidad (N:1).
 */
class Curso extends Model
{
    protected $table = 'cursos';

    const CREATED_AT = 'fecha_creacion';
    const UPDATED_AT = 'fecha_actualizacion';

    protected $fillable = [
        'especialidad_id',
        'nombre',
        'descripcion',
        'imagen',
        'modalidad',
        'instructor',
        'fecha_inicio',
        'duracion',
        'costo',
        'que_aprendera',
        'que_se_realizara',
    ];

    // Obtiene la especialidad a la que pertenece este curso
    public function especialidad()
    {
        return $this->belongsTo(Especialidad::class, 'especialidad_id');
    }
}
