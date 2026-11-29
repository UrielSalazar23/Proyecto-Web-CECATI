<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/*
 * Migración para crear la tabla 'actividades_culturales'.
 * Almacena las actividades dinámicas que se muestran en la sección Cultura de Inicio.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('actividades_culturales', function (Blueprint $table) {
            $table->id();
            $table->string('titulo', 200);
            $table->text('descripcion');
            $table->string('imagen')->default('assets/images/placeholder.svg');
            $table->string('fecha', 120)->nullable(); // Fecha o periodo de publicación
            $table->timestamp('fecha_creacion')->nullable();
            $table->timestamp('fecha_actualizacion')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('actividades_culturales');
    }
};
