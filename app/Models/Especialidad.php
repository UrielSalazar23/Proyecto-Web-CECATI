<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/*
 * Modelo Eloquent para la tabla 'especialidades'.
 * Relación: Una especialidad tiene muchos cursos (1:N).
 */
class Especialidad extends Model
{
    protected $table = 'especialidades';

    const CREATED_AT = 'fecha_creacion';
    const UPDATED_AT = 'fecha_actualizacion';

    protected $fillable = [
        'nombre',
        'descripcion',
        'imagen',
    ];

    // Una especialidad puede tener varios cursos registrados
    public function cursos()
    {
        return $this->hasMany(Curso::class, 'especialidad_id');
    }
}
