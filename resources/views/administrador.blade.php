@extends('layouts.app')

@section('titulo', 'CECATI 59 | Panel de administración')

@section('css_pagina')
  <link rel="stylesheet" href="{{ asset('css/pages/administrador.css') }}">
@endsection

@section('contenido')
  <main class="contenedor seccion">
    <h1>Panel de administración</h1>

    <div class="barra-admin">
      <div>
        <strong>Sesión iniciada:</strong> {{ session('usuario_nombre') }}
        <span style="color:#555; font-size:.9rem;">({{ session('usuario_correo') }})</span>
      </div>
      <form method="POST" action="{{ route('logout') }}">
        @csrf
        <button type="submit" class="btn btn-claro">Cerrar sesión</button>
      </form>
    </div>

    <div id="aviso-operacion"></div>

    <nav class="pestanas">
      <button class="btn btn-claro activo" data-pestana="especialidades" onclick="mostrarEspecialidades()">Especialidades</button>
      <button class="btn btn-claro" data-pestana="cursos" onclick="mostrarCursos()">Cursos</button>
      <button class="btn btn-claro" data-pestana="actividades" onclick="mostrarCultura()">Actividades culturales</button>
    </nav>

    <div class="tabla-contenedor" id="tabla"></div>
  </main>
@endsection

@section('scripts_pagina')
  <script>
    window.ADMIN_DATOS = @json([
      'especialidades' => $especialidades,
      'cursos' => $cursos,
      'actividades' => $actividades
    ]);
  </script>
  <script src="{{ asset('js/pages/administrador.js') }}"></script>
@endsection
