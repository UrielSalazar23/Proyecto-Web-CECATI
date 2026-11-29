# ELEMENTOS ADICIONALES UTILIZADOS EN EL PROYECTO CECATI 59

Este documento registra los conceptos básicos de programación de bases de datos y backend aplicados en el sitio web escolar **CECATI 59**, así como las herramientas adicionales de **PHP y Laravel** necesarias para que el sistema opere de manera segura, ordenada y funcional con **MySQL (XAMPP)**.

---

## A. Elementos básicos utilizados

A continuación se relacionan los conceptos fundamentales vistos en clase con su implementación real dentro del proyecto en Laravel:

### 1. Conexión a base de datos y selección de base de datos
- **Concepto tradicional:** Conectar al servidor MySQL con usuario/contraseña y seleccionar la base de datos de trabajo.
- **Dónde se utiliza:** Archivo `.env` y `config/database.php`.
- **Equivalente en Laravel:** Configuración centralizada mediante variables de entorno (`DB_CONNECTION=mysql`, `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_DATABASE=cecati59`, `DB_USERNAME=root`, `DB_PASSWORD=`). Laravel administra internamente una única conexión PDO hacia MySQL sin duplicar conexiones en cada archivo.

### 2. Consultas `SELECT` y recuperación de registros
- **Concepto tradicional:** Ejecutar `SELECT * FROM tabla` o `SELECT ... WHERE ...` y recorrer las filas recuperadas.
- **Dónde se utiliza:**
  - `app/Http/Controllers/SitioController.php`: recuperar actividades culturales en Inicio, especialidades en Especialidades, todos los cursos o cursos filtrados por especialidad (`WHERE especialidad_id = ?`) en Cursos, y el detalle de un curso específico (`findOrFail($id)`).
  - `app/Http/Controllers/AdminController.php`: consultar especialidades, cursos y actividades culturales para las tablas del administrador.
  - `app/Http/Controllers/AuthController.php`: buscar al usuario administrador por correo electrónico (`WHERE correo = ?`).
- **Equivalente en Laravel:** Métodos de consulta de Eloquent como `ActividadCultural::orderBy('id', 'desc')->get()`, `Curso::where('especialidad_id', $id)->get()`, `Especialidad::withCount('cursos')->get()` y `Usuario::where('correo', ...)->first()`.

### 3. Consultas `INSERT`
- **Concepto tradicional:** `INSERT INTO tabla (columnas...) VALUES (valores...)`.
- **Dónde se utiliza:**
  - `EspecialidadController@store` (`app/Http/Controllers/EspecialidadController.php`)
  - `CursoController@store` (`app/Http/Controllers/CursoController.php`)
  - `ActividadCulturalController@store` (`app/Http/Controllers/ActividadCulturalController.php`)
  - `DatabaseSeeder@run` (`database/seeders/DatabaseSeeder.php`)
- **Equivalente en Laravel:** `Modelo::create([...])` (y `firstOrCreate` / `updateOrCreate` en el seeder inicial), que ejecuta una sentencia `INSERT` preparada contra MySQL para evitar inyección SQL.

### 4. Consultas `UPDATE`
- **Concepto tradicional:** `UPDATE tabla SET campo = valor WHERE id = ?`.
- **Dónde se utiliza:**
  - `EspecialidadController@update`
  - `CursoController@update`
  - `ActividadCulturalController@update`
- **Equivalente en Laravel:** Buscar el registro con `findOrFail($id)` y ejecutar `$registro->update([...])`, actualizando tanto los campos de texto como la ruta de la nueva imagen cuando corresponde.

### 5. Consultas `DELETE`
- **Concepto tradicional:** `DELETE FROM tabla WHERE id = ?`.
- **Dónde se utiliza:**
  - `EspecialidadController@destroy` (verifica primero `cursos_count > 0` para impedir eliminar especialidades que aún tengan cursos relacionados).
  - `CursoController@destroy`
  - `ActividadCulturalController@destroy`
- **Equivalente en Laravel:** `$registro->delete()`, acompañado de clave foránea con restricción `restrictOnDelete()` en MySQL.

### 6. Intercambio de datos mediante `JSON`
- **Concepto tradicional:** Codificar y decodificar estructuras de datos en texto JSON (`json_encode` / `JSON.parse`) para comunicar PHP con JavaScript.
- **Dónde se utiliza:**
  - `SitioController@detalleCurso`: responde con `response()->json([...])` al abrir el modal «Más información» de un curso.
  - `EspecialidadController`, `CursoController` y `ActividadCulturalController`: devuelven respuestas JSON con el estado de la operación (`ok`, `mensaje`, `registro` o `errors`) para actualizar las tablas dinámicamente sin perder los datos del formulario si ocurre un error.
  - Vistas Blade (`inicio.blade.php`, `especialidades.blade.php`, `cursos.blade.php`, `administrador.blade.php`): entregan los registros consultados en MySQL a los componentes existentes de JavaScript mediante `@json(...)`.

### 7. Manejo de sesiones (`$_SESSION`)
- **Concepto tradicional:** Iniciar sesión con `session_start()`, guardar datos en `$_SESSION['usuario_id']` y destruirla con `session_destroy()`.
- **Dónde se utiliza:** `app/Http/Controllers/AuthController.php` y `app/Http/Middleware/AdminSesionMiddleware.php`.
- **Equivalente en Laravel:** `$request->session()->put(...)` para guardar los datos del administrador autenticado, `$request->session()->has('usuario_id')` para comprobar si hay sesión activa, y `$request->session()->invalidate()` al cerrar sesión.

---

## B. Elementos adicionales utilizados

### 1. Eloquent ORM y Modelos
1. **Nombre del elemento:** Eloquent ORM (`Model`).
2. **Descripción sencilla:** Herramienta de Laravel que representa cada tabla de MySQL mediante una clase de PHP llamada *Modelo*, permitiendo consultar, insertar, editar y borrar registros con métodos claros.
3. **Motivo por el que fue necesario:** Evita escribir cadenas SQL manuales propensas a errores o inyección SQL y configura automáticamente las columnas `fecha_creacion` y `fecha_actualizacion`.
4. **Archivo o sección donde se utiliza:** `app/Models/Especialidad.php`, `app/Models/Curso.php`, `app/Models/ActividadCultural.php` y `app/Models/Usuario.php`.
5. **Ejemplo breve de implementación:**
```php
class Especialidad extends Model
{
    protected $table = 'especialidades';
    const CREATED_AT = 'fecha_creacion';
    const UPDATED_AT = 'fecha_actualizacion';
    protected $fillable = ['nombre', 'descripcion', 'imagen'];
}
```

### 2. Relaciones entre modelos (`hasMany` y `belongsTo`)
1. **Nombre del elemento:** Relaciones Eloquent `1:N` (`hasMany` / `belongsTo`).
2. **Descripción sencilla:** Métodos dentro de los modelos que conectan una especialidad con sus cursos asociados a través de la clave foránea `especialidad_id`.
3. **Motivo por el que fue necesario:** Permite obtener el nombre de la especialidad de cada curso sin duplicar datos y contar cuántos cursos pertenecen a cada especialidad (`withCount('cursos')`).
4. **Archivo o sección donde se utiliza:** `app/Models/Especialidad.php` y `app/Models/Curso.php`.
5. **Ejemplo breve de implementación:**
```php
// En Especialidad.php
public function cursos()
{
    return $this->hasMany(Curso::class, 'especialidad_id');
}

// En Curso.php
public function especialidad()
{
    return $this->belongsTo(Especialidad::class, 'especialidad_id');
}
```

### 3. Migraciones y Seeders de base de datos
1. **Nombre del elemento:** Migraciones (`Migration`) y Semillas (`Seeder`).
2. **Descripción sencilla:** Archivos PHP que crean automáticamente las tablas, columnas y claves foráneas en MySQL (`php artisan migrate`) y cargan los registros iniciales junto con el usuario administrador (`php artisan db:seed`).
3. **Motivo por el que fue necesario:** Garantiza que cualquier computadora con XAMPP pueda construir exactamente la misma estructura de base de datos sin importar scripts SQL manualmente.
4. **Archivo o sección donde se utiliza:** `database/migrations/*.php` y `database/seeders/DatabaseSeeder.php`.
5. **Ejemplo breve de implementación:**
```php
Schema::create('cursos', function (Blueprint $table) {
    $table->id();
    $table->foreignId('especialidad_id')
          ->constrained('especialidades')
          ->cascadeOnUpdate()
          ->restrictOnDelete();
    $table->string('nombre', 200);
});
```

### 4. Controladores (`Controllers`)
1. **Nombre del elemento:** Controladores HTTP.
2. **Descripción sencilla:** Clases encargadas de recibir las peticiones del navegador, consultar o modificar la base de datos y devolver una vista o una respuesta JSON.
3. **Motivo por el que fue necesario:** Separa la lógica de negocio y acceso a datos del código HTML/CSS/JS del frontend.
4. **Archivo o sección donde se utiliza:** `app/Http/Controllers/SitioController.php`, `AuthController.php`, `AdminController.php`, `EspecialidadController.php`, `CursoController.php` y `ActividadCulturalController.php`.
5. **Ejemplo breve de implementación:**
```php
public function inicio()
{
    $actividades = ActividadCultural::orderBy('id', 'desc')->get();
    return view('inicio', compact('actividades'));
}
```

### 5. Sistema de Rutas (`Routes`)
1. **Nombre del elemento:** Enrutador web de Laravel (`Route`).
2. **Descripción sencilla:** Define qué controlador y método debe ejecutarse para cada dirección URL y método HTTP (`GET`, `POST`, `PUT`, `DELETE`).
3. **Motivo por el que fue necesario:** Conecta las cuatro páginas del sitio, el inicio de sesión y las operaciones administrativas bajo URLs limpias y organizadas.
4. **Archivo o sección donde se utiliza:** `routes/web.php`.
5. **Ejemplo breve de implementación:**
```php
Route::get('/cursos', [SitioController::class, 'cursos'])->name('cursos');
Route::post('/admin/cursos', [CursoController::class, 'store'])->name('admin.cursos.store');
```

### 6. Middleware de sesión (`AdminSesionMiddleware`)
1. **Nombre del elemento:** Middleware HTTP personalizado.
2. **Descripción sencilla:** Filtro que intercepta las solicitudes dirigidas al panel de administración antes de llegar al controlador para comprobar que exista una sesión activa de administrador.
3. **Motivo por el que fue necesario:** Impide que visitantes sin sesión accedan a `/administrador` o envíen peticiones para crear, editar o borrar registros.
4. **Archivo o sección donde se utiliza:** `app/Http/Middleware/AdminSesionMiddleware.php` y `bootstrap/app.php`.
5. **Ejemplo breve de implementación:**
```php
if (!$request->session()->has('usuario_id') || $request->session()->get('usuario_rol') !== 'admin') {
    return redirect()->route('login')->with('error', 'Inicia sesión para acceder al panel.');
}
return $next($request);
```

### 7. Motor de plantillas Blade
1. **Nombre del elemento:** Vistas Blade (`.blade.php`).
2. **Descripción sencilla:** Sistema de plantillas de Laravel que permite reutilizar una estructura común (`layouts/app.blade.php`), generar rutas de archivos estáticos con `asset()` y conservar valores previos de formularios con `old()`.
3. **Motivo por el que fue necesario:** Evita repetir el esqueleto HTML en todas las páginas y conecta limpiamente los datos de PHP con el HTML y JavaScript existentes.
4. **Archivo o sección donde se utiliza:** `resources/views/layouts/app.blade.php`, `inicio.blade.php`, `especialidades.blade.php`, `cursos.blade.php`, `login.blade.php` y `administrador.blade.php`.
5. **Ejemplo breve de implementación:**
```blade
<input type="email" name="correo" value="{{ old('correo') }}">
<script>
  window.DATOS_CULTURA = @json($actividades);
</script>
```

### 8. Validación de formularios e imágenes
1. **Nombre del elemento:** Validador de solicitudes (`$request->validate()`).
2. **Descripción sencilla:** Verifica automáticamente que los campos obligatorios no lleguen vacíos, que las relaciones existan en la base de datos y que los archivos subidos sean imágenes válidas dentro del peso permitido.
3. **Motivo por el que fue necesario:** Protege la base de datos frente a registros incompletos o archivos que no sean imágenes y devuelve mensajes claros en español.
4. **Archivo o sección donde se utiliza:** `AuthController.php`, `EspecialidadController.php`, `CursoController.php` y `ActividadCulturalController.php`.
5. **Ejemplo breve de implementación:**
```php
$datos = $request->validate([
    'nombre'      => ['required', 'string', 'max:150'],
    'descripcion' => ['required', 'string', 'max:2000'],
    'imagen'      => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
]);
```

### 9. Protección CSRF (Cross-Site Request Forgery)
1. **Nombre del elemento:** Token de seguridad CSRF (`@csrf` y encabezado `X-CSRF-TOKEN`).
2. **Descripción sencilla:** Código único por sesión que Laravel exige en peticiones `POST`, `PUT` y `DELETE` para confirmar que el formulario fue enviado legítimamente desde el propio sitio.
3. **Motivo por el que fue necesario:** Laravel bloquea por seguridad cualquier modificación de datos que no incluya un token CSRF válido.
4. **Archivo o sección donde se utiliza:** `resources/views/layouts/app.blade.php`, `login.blade.php`, `administrador.blade.php` y `public/js/pages/administrador.js`.
5. **Ejemplo breve de implementación:**
```javascript
headers: {
  "Accept": "application/json",
  "X-CSRF-TOKEN": window.APP_CONFIG.csrfToken
}
```

### 10. Hash seguro de contraseñas (`Hash`)
1. **Nombre del elemento:** Cifrado unidireccional de contraseñas (`Hash::make` y `Hash::check`).
2. **Descripción sencilla:** Transforma la contraseña del administrador en un hash seguro (Bcrypt) antes de guardarla en MySQL y permite verificarla al iniciar sesión sin almacenarla en texto plano.
3. **Motivo por el que fue necesario:** Cumple con el requisito de almacenamiento seguro de contraseñas en la tabla `usuarios`.
4. **Archivo o sección donde se utiliza:** `database/seeders/DatabaseSeeder.php` y `app/Http/Controllers/AuthController.php`.
5. **Ejemplo breve de implementación:**
```php
// Guardar contraseña cifrada
'password' => Hash::make('admin123')

// Verificar contraseña al iniciar sesión
Hash::check($datos['password'], $usuario->password)
```

### 11. Almacenamiento de archivos (`Storage`)
1. **Nombre del elemento:** Sistema de almacenamiento de archivos de Laravel (`Storage::disk('public')`).
2. **Descripción sencilla:** Guarda las imágenes subidas en carpetas organizadas dentro de `public/storage/` y permite borrar la imagen anterior cuando se actualiza o elimina un registro, guardando únicamente la ruta relativa en MySQL.
3. **Motivo por el que fue necesario:** Permite registrar y actualizar imágenes reales para especialidades, cursos y actividades culturales sin guardar binarios pesados dentro de MySQL.
4. **Archivo o sección donde se utiliza:** `app/Http/Controllers/Controller.php` y `config/filesystems.php`.
5. **Ejemplo breve de implementación:**
```php
$rutaRelativaDisco = $archivo->store($carpeta, 'public');
return 'storage/' . $rutaRelativaDisco;
```

### 12. Fetch API, `FormData` y `async/await`
1. **Nombre del elemento:** `fetch()`, `FormData` y funciones asíncronas (`async` / `await`) en JavaScript vanilla.
2. **Descripción sencilla:** Funciones nativas del navegador para enviar formularios (incluyendo archivos de imagen) a Laravel y recibir respuestas JSON sin recargar toda la página.
3. **Motivo por el que fue necesario:** Permite conservar intacto el funcionamiento de los modales existentes en Cursos y Administrador, manteniendo los datos escritos en pantalla si ocurre algún error de validación.
4. **Archivo o sección donde se utiliza:** `public/js/pages/cursos.js` y `public/js/pages/administrador.js`.
5. **Ejemplo breve de implementación:**
```javascript
const respuesta = await fetch(urlSitio("/cursos/" + id), {
  headers: { "Accept": "application/json" }
});
const datos = await respuesta.json();
```

---

## C. Funciones tradicionales que no se utilizaron

En el desarrollo con PHP actual (PHP 8.2) y Laravel 12 no se incluyeron directamente las siguientes funciones clásicas:

1. **`mysql_connect()`**
   - **Por qué no se utilizó:** Pertenece a la antigua extensión `ext/mysql`, la cual quedó obsoleta en PHP 5.5 y fue **eliminada por completo desde PHP 7.0**. Intentar invocarla en PHP actual produce un error fatal (`Uncaught Error: Call to undefined function mysql_connect()`).
   - **Qué la sustituye:** El gestor de conexiones de Laravel (basado internamente en **PDO MySQL** configurado desde `.env`).

2. **`mysqli_query()`**
   - **Por qué no se utilizó:** Pertenece a la extensión procedural MySQLi. Abrir una conexión MySQLi paralela dentro de un proyecto Laravel duplicaría conexiones hacia la base de datos y omitiría la protección automática de sentencias preparadas del framework.
   - **Qué la sustituye:** Las consultas mediante **Eloquent ORM** (`Especialidad::create(...)`, `Curso::where(...)->get()`, `$registro->update(...)`, `$registro->delete()`), que ejecutan las mismas sentencias `SELECT`, `INSERT`, `UPDATE` y `DELETE` sobre la conexión única administrada por Laravel.

3. **`mysqli_fetch_array()`**
   - **Por qué no se utilizó:** En PHP procedural se utilizaba dentro de ciclos `while` para extraer fila por fila el resultado de `mysqli_query()`. Al trabajar con Laravel, los resultados ya se entregan hidratados como colecciones de objetos o arreglos listos para usarse o convertirse a JSON.
   - **Qué la sustituye:** Los métodos `get()`, `first()` y `findOrFail()` de Eloquent, que devuelven colecciones y modelos directamente iterables en PHP y serializables a JSON.

---

## D. Resumen

| Elemento | Básico o adicional | Uso en el proyecto |
|---|---|---|
| Conexión a MySQL (`.env`) | Básico | Configurar el acceso único de PHP/Laravel hacia la base de datos `cecati59` en XAMPP. |
| Consultas `SELECT` | Básico | Obtener especialidades, cursos (totales y por especialidad), actividades culturales y usuario admin. |
| Consultas `INSERT` | Básico | Registrar nuevas especialidades, cursos, actividades culturales y datos semilla iniciales. |
| Consultas `UPDATE` | Básico | Modificar la información y las imágenes de especialidades, cursos y actividades culturales. |
| Consultas `DELETE` | Básico | Eliminar registros verificando antes que una especialidad no tenga cursos asociados. |
| Intercambio `JSON` | Básico | Consultar el detalle del modal de cursos y enviar/recibir respuestas en el panel administrativo. |
| Manejo de sesiones | Básico | Iniciar sesión del administrador, proteger el panel y cerrar/invalidar la sesión (`session()`). |
| Eloquent ORM y Modelos | Adicional | Representar en PHP las tablas `especialidades`, `cursos`, `actividades_culturales` y `usuarios`. |
| Relaciones (`hasMany` / `belongsTo`) | Adicional | Vincular cada curso con su especialidad y contar los cursos por especialidad. |
| Migraciones y Seeders | Adicional | Crear automáticamente las tablas con claves foráneas y cargar el administrador y datos iniciales. |
| Controladores (`Controllers`) | Adicional | Organizar las consultas y validaciones de las páginas públicas, autenticación y CRUD. |
| Rutas (`Routes`) | Adicional | Conectar las URLs del sitio y del panel administrativo con sus respectivos controladores. |
| Middleware (`AdminSesionMiddleware`) | Adicional | Bloquear el acceso al administrador cuando no existe una sesión válida iniciada. |
| Plantillas Blade | Adicional | Reutilizar el diseño HTML/CSS común e inyectar rutas dinámicas y datos iniciales. |
| Validación (`$request->validate`) | Adicional | Verificar campos obligatorios y formatos válidos de imagen con mensajes en español. |
| Protección CSRF | Adicional | Proteger los formularios de inicio de sesión y administración contra peticiones externas falsificadas. |
| Hash de contraseñas (`Hash`) | Adicional | Guardar y verificar de forma cifrada la contraseña del administrador en MySQL. |
| Almacenamiento (`Storage`) | Adicional | Guardar imágenes en `public/storage/` y almacenar únicamente su ruta relativa en MySQL. |
| Fetch API, `FormData` y `async/await` | Adicional | Enviar formularios con imágenes desde los modales y mostrar errores sin perder los datos capturados. |
