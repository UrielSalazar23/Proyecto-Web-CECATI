@extends('layouts.app')

@section('titulo', 'CECATI 59 | Inicio')

@section('css_pagina')
  <link rel="stylesheet" href="{{ asset('css/pages/inicio.css') }}">
@endsection

@section('contenido')
  <main>
    <section class="contenedor seccion" id="conocenos">
      <h1>CECATI 59</h1>
      <div class="bloque">
        <h2>Conócenos</h2>
        <!-- TEXTO PROVISIONAL: reemplazar con la descripción oficial -->
        <p>Centro de Capacitación para el Trabajo Industrial (CECATI), parte de la Secretaría de Educación Pública. Aquí podrás conocer nuestras especialidades, cursos y actividades culturales. <em>(Texto provisional.)</em></p>
      </div>
    </section>

    <section class="contenedor seccion" id="oferta">
      <h2>Oferta educativa</h2>
      <p>Consulta las especialidades y los cursos que ofrece el plantel.</p>
      <a class="btn btn-primario" href="{{ route('cursos') }}">Ver cursos</a>
    </section>

    <section class="contenedor seccion" id="cultura">
      <h2>Cultura</h2>
      <div class="rejilla" id="lista-cultura"></div>
    </section>

    <section class="contenedor seccion" id="contacto">
      <h2>Contacto</h2>
      <div class="contacto">
        <ul class="lista-contacto" id="datos-contacto"></ul>
        <!-- Espacio reservado para integrar un mapa en una versión futura -->
        <div class="mapa-provisional">Mapa (por integrar)</div>
      </div>
    </section>
  </main>
@endsection

@section('scripts_pagina')
  <script>
    window.DATOS_CULTURA = @json($actividades);
  </script>
  <script src="{{ asset('js/pages/inicio.js') }}"></script>
@endsection
