<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/*
 * Migración para crear la tabla 'cursos'.
 * Incluye clave foránea hacia 'especialidades' con restricción ON DELETE RESTRICT
 * para impedir borrar una especialidad que todavía tenga cursos asociados.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cursos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('especialidad_id')
                  ->constrained('especialidades')
                  ->cascadeOnUpdate()
                  ->restrictOnDelete();
            $table->string('nombre', 200);
            $table->text('descripcion')->nullable();
            $table->string('imagen')->default('assets/images/placeholder.svg');
            $table->string('modalidad', 100)->default('Por definir');
            $table->string('instructor', 150)->default('Por definir');
            $table->string('fecha_inicio', 100)->default('Por definir');
            $table->string('duracion', 100)->default('Por definir');
            $table->string('costo', 100)->default('Por definir');
            $table->text('que_aprendera')->nullable();
            $table->text('que_se_realizara')->nullable();
            $table->timestamp('fecha_creacion')->nullable();
            $table->timestamp('fecha_actualizacion')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cursos');
    }
};
