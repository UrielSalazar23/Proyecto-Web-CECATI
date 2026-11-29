<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/*
 * Modelo Eloquent para la tabla 'actividades_culturales'.
 * Registros independientes mostrados en la página de Inicio y en el panel de administración.
 */
class ActividadCultural extends Model
{
    protected $table = 'actividades_culturales';

    const CREATED_AT = 'fecha_creacion';
    const UPDATED_AT = 'fecha_actualizacion';

    protected $fillable = [
        'titulo',
        'descripcion',
        'imagen',
        'fecha',
    ];
}
