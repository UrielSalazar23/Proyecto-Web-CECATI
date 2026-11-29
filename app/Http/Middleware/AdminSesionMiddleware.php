<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/*
 * Middleware que protege el acceso al panel de administración.
 * Equivalente en PHP tradicional a verificar isset($_SESSION['usuario_id']).
 */
class AdminSesionMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->session()->has('usuario_id') || $request->session()->get('usuario_rol') !== 'admin') {
            if ($request->expectsJson()) {
                return response()->json([
                    'ok'      => false,
                    'mensaje' => 'Debes iniciar sesión como administrador para realizar esta acción.',
                ], 401);
            }

            return redirect()->route('login')
                ->with('error', 'Inicia sesión para acceder al panel de administración.');
        }

        return $next($request);
    }
}
