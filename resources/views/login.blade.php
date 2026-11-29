@extends('layouts.app')

@section('titulo', 'CECATI 59 | Acceso Administrador')

@section('css_pagina')
  <link rel="stylesheet" href="{{ asset('css/pages/administrador.css') }}">
@endsection

@section('contenido')
  <main class="contenedor seccion">
    <div class="contenedor-login">
      <h1 style="text-align:center; font-size:1.6rem;">Acceso al Administrador</h1>
      <p style="text-align:center; margin-bottom:1rem; color:#555; font-size:.95rem;">
        Ingresa tus credenciales para gestionar especialidades, cursos y actividades culturales.
      </p>

      @if(session('exito'))
        <div class="alerta alerta-exito">{{ session('exito') }}</div>
      @endif

      @if(session('error'))
        <div class="alerta alerta-error">{{ session('error') }}</div>
      @endif

      @if($errors->any())
        <ul class="lista-errores" style="margin-bottom:1rem;">
          @foreach($errors->all() as $error)
            <li>{{ $error }}</li>
          @endforeach
        </ul>
      @endif

      <form class="formulario" method="POST" action="{{ route('login.post') }}" novalidate>
        @csrf
        <label>Correo electrónico
          <input type="email" name="correo" value="{{ old('correo') }}" placeholder="admin@cecati59.edu.mx" autofocus>
        </label>
        <label>Contraseña
          <input type="password" name="password" placeholder="••••••••">
        </label>
        <div class="botones" style="justify-content:stretch;">
          <button type="submit" class="btn btn-primario" style="width:100%;">Iniciar sesión</button>
        </div>
      </form>
    </div>
  </main>
@endsection
