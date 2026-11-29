<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

/*
 * Controlador de inicio y cierre de sesión para el administrador.
 * Utiliza el sistema de sesiones de Laravel como equivalente moderno y seguro de $_SESSION.
 */
class AuthController extends Controller
{
    // Muestra el formulario de acceso (si ya hay sesión activa, redirige al panel)
    public function mostrarLogin(Request $request)
    {
        if ($request->session()->has('usuario_id') && $request->session()->get('usuario_rol') === 'admin') {
            return redirect()->route('administrador');
        }

        return view('login');
    }

    // Verifica correo y contraseña contra la tabla 'usuarios' en MySQL
    public function iniciarSesion(Request $request)
    {
        $datos = $request->validate([
            'correo'   => ['required', 'email'],
            'password' => ['required', 'string'],
        ], [
            'correo.required'   => 'Ingresa tu correo electrónico.',
            'correo.email'      => 'Ingresa un formato de correo electrónico válido.',
            'password.required' => 'Ingresa tu contraseña.',
        ]);

        // Equivalente a: SELECT * FROM usuarios WHERE correo = ? LIMIT 1
        $usuario = Usuario::where('correo', $datos['correo'])->first();

        if (!$usuario || !Hash::check($datos['password'], $usuario->password)) {
            return back()
                ->withInput($request->only('correo'))
                ->withErrors(['credenciales' => 'El correo electrónico o la contraseña son incorrectos.']);
        }

        if ($usuario->rol !== 'admin') {
            return back()
                ->withInput($request->only('correo'))
                ->withErrors(['credenciales' => 'Tu cuenta no cuenta con permisos de administrador.']);
        }

        // Regenera el identificador de sesión por seguridad y guarda datos del usuario (equivalente a $_SESSION)
        $request->session()->regenerate();
        $request->session()->put([
            'usuario_id'     => $usuario->id,
            'usuario_nombre' => $usuario->nombre,
            'usuario_correo' => $usuario->correo,
            'usuario_rol'    => $usuario->rol,
        ]);

        return redirect()->route('administrador');
    }

    // Cierra e invalida la sesión actual (equivalente a session_destroy() en PHP tradicional)
    public function cerrarSesion(Request $request)
    {
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login')->with('exito', 'Has cerrado sesión correctamente.');
    }
}
