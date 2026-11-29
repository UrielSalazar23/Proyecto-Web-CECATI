@extends('layouts.app')

@section('titulo', 'CECATI 59 | Cursos')

@section('css_pagina')
  <link rel="stylesheet" href="{{ asset('css/pages/cursos.css') }}">
@endsection

@section('contenido')
  <main class="contenedor seccion">
    <h1 id="titulo-cursos">
      {{ $especialidadActual ? 'Cursos: ' . $especialidadActual->nombre : 'Cursos' }}
    </h1>

    @if($especialidadActual)
      <p id="aviso-filtro"><a href="{{ route('cursos') }}">← Ver todos los cursos</a></p>
    @elseif($avisoFiltro)
      <p class="aviso" id="aviso-filtro">{{ $avisoFiltro }}</p>
    @endif

    <div class="rejilla" id="lista-cursos"></div>
  </main>
@endsection

@section('scripts_pagina')
  <script>
    window.DATOS_PAGINA_CURSOS = @json([
      'cursos' => $cursos,
      'mensajeVacio' => $especialidadActual
        ? 'La especialidad "' . $especialidadActual->nombre . '" aún no tiene cursos registrados.'
        : 'No hay cursos registrados en este momento.'
    ]);
  </script>
  <script src="{{ asset('js/pages/cursos.js') }}"></script>
@endsection
