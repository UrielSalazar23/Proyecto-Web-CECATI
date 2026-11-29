<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/*
 * Migración para crear la tabla 'especialidades'.
 * Equivalente en SQL tradicional a: CREATE TABLE especialidades (...)
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('especialidades', function (Blueprint $table) {
            $table->id(); // Clave primaria autoincremental (id)
            $table->string('nombre', 150);
            $table->text('descripcion')->nullable();
            $table->string('imagen')->default('assets/images/placeholder.svg');
            $table->timestamp('fecha_creacion')->nullable();
            $table->timestamp('fecha_actualizacion')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('especialidades');
    }
};
