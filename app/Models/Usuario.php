<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/*
 * Modelo Eloquent para la tabla 'usuarios'.
 * Almacena las cuentas autorizadas para ingresar al panel de administración.
 */
class Usuario extends Model
{
    protected $table = 'usuarios';

    const CREATED_AT = 'fecha_creacion';
    const UPDATED_AT = 'fecha_actualizacion';

    protected $fillable = [
        'nombre',
        'correo',
        'password',
        'rol',
    ];

    // Evita exponer la contraseña cifrada al convertir el modelo a arreglo o JSON
    protected $hidden = [
        'password',
    ];
}
