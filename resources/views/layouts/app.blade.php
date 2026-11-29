<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <title>@yield('titulo', 'CECATI 59')</title>
  <link rel="stylesheet" href="{{ asset('css/base.css') }}">
  <link rel="stylesheet" href="{{ asset('css/layout.css') }}">
  <link rel="stylesheet" href="{{ asset('css/components.css') }}">
  @yield('css_pagina')
  <link rel="stylesheet" href="{{ asset('css/responsive.css') }}">
</head>
<body>
  <header id="navbar"></header>

  @yield('contenido')

  <footer id="footer"></footer>

  <script>
    window.APP_CONFIG = {
      baseUrl: @json(url('/')),
      csrfToken: @json(csrf_token()),
      adminAutenticado: @json(session()->has('usuario_id') && session('usuario_rol') === 'admin'),
      rutaActual: @json('/' . ltrim(request()->path(), '/'))
    };
  </script>
  <script src="{{ asset('js/data/institucion.js') }}"></script>
  <script src="{{ asset('js/components/navbar.js') }}"></script>
  <script src="{{ asset('js/components/footer.js') }}"></script>
  <script src="{{ asset('js/components/card.js') }}"></script>
  <script src="{{ asset('js/components/modal.js') }}"></script>
  @yield('scripts_pagina')
</body>
</html>
