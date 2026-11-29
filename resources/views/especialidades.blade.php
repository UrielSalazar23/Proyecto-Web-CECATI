@extends('layouts.app')

@section('titulo', 'CECATI 59 | Especialidades')

@section('css_pagina')
  <link rel="stylesheet" href="{{ asset('css/pages/especialidades.css') }}">
@endsection

@section('contenido')
  <main class="contenedor seccion">
    <h1>Especialidades</h1>
    <div class="rejilla" id="lista-especialidades"></div>
  </main>
@endsection

@section('scripts_pagina')
  <script>
    window.DATOS_ESPECIALIDADES = @json($especialidades);
  </script>
  <script src="{{ asset('js/pages/especialidades.js') }}"></script>
@endsection
