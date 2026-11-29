# Guía de Ejecución del Proyecto CECATI 59 (Laravel + MySQL + XAMPP)

Ubicación actual del proyecto:
`D:\Codigos\cecati59-sitio\cecati59`

---

## 1. Iniciar servicios en XAMPP

1. Abre **XAMPP Control Panel** (`C:\xampp\xampp-control.exe`).
2. Inicia los módulos **Apache** y **MySQL** (deben mostrarse en verde).

---

## 2. Crear la base de datos `cecati59` y el usuario `ury`

Para crear un nuevo usuario en MySQL se requiere ingresar con tu cuenta administradora `root` de MySQL (desde **phpMyAdmin** en `http://localhost/phpmyadmin` pestaña **SQL**, o bien desde consola).

### Opción A: Desde consola (PowerShell o CMD)
Ejecuta el cliente MySQL de XAMPP e ingresa la contraseña actual de `root` cuando te la solicite:

```powershell
C:\xampp\mysql\bin\mysql.exe -u root -p
```

Una vez dentro del prompt `MariaDB [(none)]>`, pega y ejecuta las siguientes consultas:

```sql
CREATE DATABASE IF NOT EXISTS cecati59 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'ury'@'localhost' IDENTIFIED BY 'pass123';
CREATE USER IF NOT EXISTS 'ury'@'127.0.0.1' IDENTIFIED BY 'pass123';

GRANT ALL PRIVILEGES ON cecati59.* TO 'ury'@'localhost';
GRANT ALL PRIVILEGES ON cecati59.* TO 'ury'@'127.0.0.1';

FLUSH PRIVILEGES;
EXIT;
```

### Opción B: Desde phpMyAdmin
1. Abre `http://localhost/phpmyadmin` e inicia sesión con `root`.
2. Entra a la pestaña **SQL**, pega las mismas consultas SQL anteriores (sin `EXIT;`) y pulsa **Continuar**.

---

## 3. Verificar archivo `.env`

El archivo `.env` del proyecto (`D:\Codigos\cecati59-sitio\cecati59\.env`) **ya quedó configurado** con las credenciales solicitadas:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=cecati59
DB_USERNAME=ury
DB_PASSWORD=pass123
```

*(Si clonas el proyecto en otra computadora desde cero, copia `.env.example` a `.env` y ejecuta `composer install` seguido de `php artisan key:generate`).*

---

## 4. Crear las tablas, datos iniciales y ejecutar el servidor

Abre **PowerShell** o **CMD** y ejecuta los siguientes comandos en orden:

```powershell
# 1. Entrar a la carpeta del proyecto
cd D:\Codigos\cecati59-sitio\cecati59

# 2. Limpiar caché de configuración (recomendado si cambiaste .env)
php artisan config:clear

# 3. Crear las 4 tablas en MySQL y cargar datos iniciales + usuario administrador
php artisan migrate --seed

# 4. Iniciar el servidor local de Laravel
php artisan serve
```

Si en algún momento deseas **reiniciar desde cero** todas las tablas de la base de datos y volver a cargar los datos semilla iniciales:

```powershell
php artisan migrate:fresh --seed
```

---

## 5. Probar las páginas en el navegador

Con `php artisan serve` activo, abre en tu navegador:

| Página | Dirección URL |
|---|---|
| **Inicio** (actividades culturales dinámicas) | `http://127.0.0.1:8000/` |
| **Especialidades** | `http://127.0.0.1:8000/especialidades` |
| **Cursos** (todos o filtrados por especialidad) | `http://127.0.0.1:8000/cursos` |
| **Iniciar sesión** | `http://127.0.0.1:8000/login` |
| **Panel de administración** (protegido por sesión) | `http://127.0.0.1:8000/administrador` |

### Credenciales iniciales del Administrador
- **Correo electrónico:** `admin@cecati59.edu.mx`
- **Contraseña:** `admin123`

---

## 6. Ejecutar las pruebas automatizadas (opcional)

Para verificar automáticamente las consultas `SELECT`, `INSERT`, `UPDATE`, `DELETE`, carga de imágenes, validaciones y sesiones sobre MySQL:

```powershell
cd D:\Codigos\cecati59-sitio\cecati59
php artisan test
# Después de correr las pruebas, vuelve a sembrar los datos iniciales para navegar el sitio:
php artisan migrate:fresh --seed
```
