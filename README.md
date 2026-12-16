# Acceso · Frontend de estacionamiento

Aplicación React con TypeScript y Vite para [TFI-ControlAcceso-API](https://github.com/mariaSomephikhay/TFI-ControlAcceso-API). Es un proyecto independiente. El prototipo HTML está en [design/index.html](design/index.html) y usa datos ilustrativos. La aplicación React obtiene los registros de Java.

## Desarrollo

Usar Node 24 y Yarn Classic 1.22.22. Desde la raíz del repositorio, ejecutar en PowerShell

```powershell
yarn install --frozen-lockfile
yarn dev
```

Abrir [el panel local](http://localhost:5173). Para consultar o modificar datos, iniciar también la API en el puerto 8080. Los cambios realizados desde la pantalla se guardan en la base que esté usando esa API.

El proxy de Vite convierte `/api/car-plates` en `http://127.0.0.1:8080/car-plates`. Si Java escucha en otro puerto, copiar `.env.example` en `.env.local`, ajustar `API_TARGET` y reiniciar Vite. Las variables `VITE_*` son públicas. No incluir secretos.

## Estructura

- `src/routes` y `src/layouts` definen la navegación y la estructura del panel.
- `src/pages` y `src/components` presentan los registros y formularios.
- `src/hooks` administra consultas y estado de interfaz. React Query actualiza los listados afectados después de cada operación.
- `src/models` conserva los nombres y tipos de los contratos de Java.
- `src/services/interfaces` define `ICarService`, `IPersonService`, `IOperatorService` e `IWebAuthService`. Sus implementaciones reciben el cliente HTTP en el constructor. El archivo `src/services/index.ts` conecta cada interfaz con su implementación.
- `src/utils` contiene la conversión de los formularios, búsquedas y cálculos de fechas.
- `tests` cubre los datos enviados, las rutas y la presentación de registros.

## Operaciones

Esta versión necesita la API con autenticación web. Al abrir el panel se comprueba la sesión antes de consultar datos. Ingresá con el usuario y la contraseña de una cuenta activa en `users`. La cuenta de titular de un auto por sí sola no da acceso.

Si tu cuenta ya existía, conservás tu contraseña. Elegí **Configurar PIN** al entrar para habilitar el lector. Luego podés cambiarlo desde **Operadores → Mi tarjeta**. Elegí un PIN diferente de la contraseña web, de 1 a 12 dígitos. Se admiten ceros iniciales.

| Función | Método y ruta | Datos |
| --- | --- | --- |
| Titulares | GET /people, GET /people/{id} | Nombre, apellido, documento y correo |
| Alta de titular | POST /people | firstName, lastName, nationalId, email opcional |
| Vehículos | GET /car-plates, GET /car-plates/{id} | id, numero, createdAt, updatedAt |
| Alta de vehículo | POST /car-plates | numero, personId, description opcional |
| Edición y baja | PUT /car-plates/{id}, DELETE /car-plates/{id} | PUT recibe solo numero. DELETE no lleva cuerpo |
| Importación | POST /car-plates/import | Multipart con archivo y personId. Devuelve cantidad |
| Sesión web | POST /auth/login | Formulario con username y password |
| Estado de sesión | GET /auth/session | username y pinConfigured |
| Cierre de sesión | POST /auth/logout | Invalida la sesión |
| PIN propio | POST /auth/pin | password actual y pinCard nuevo |
| Alta de operador | POST /users/new | username, password, cardUid y pinCard |
| Lector de tarjeta | POST /users/login | cardUid y pinCard como texto para conservar los ceros iniciales |

Cada titular puede tener varios vehículos. Los operadores usan una tarjeta para identificarse y se gestionan por separado. El servidor valida los patrones de patente y los límites del CSV configurados en Java. El archivo se lee como UTF-8, con una patente por fila y un encabezado opcional `patente`. Todas las filas de una carga corresponden a un mismo titular.

El panel cuenta los registros disponibles. Las altas del mes corresponden a vehículos que siguen registrados y a su fecha de creación. No se deducen ingresos, salidas ni ocupación del estacionamiento.

## Límites actuales

La consulta de patentes omite titular y descripción. Todavía faltan el listado de operadores y las consultas de movimientos e historial. Tres PIN incorrectos acumulados bloquean la cuenta. Un error de contraseña web no suma intentos de tarjeta.

La sesión se mantiene en Java mediante una cookie HttpOnly. El frontend obtiene un token de `GET /auth/csrf` para las escrituras y evita almacenar credenciales en el navegador. Al publicar, servir `dist` por HTTPS con retorno a `index.html` para las rutas de React y un proxy inverso en el mismo origen para `/api`. Activar cookies seguras en Spring. El proxy de Vite solo funciona en desarrollo y en la vista previa local.

## Verificación

```powershell
yarn lint
yarn test
yarn build
yarn preview
```

Las pruebas de Vitest usan un adaptador HTTP de prueba y no requieren MySQL. Para comprobar la integración en un navegador, usar una base de prueba independiente, crear un titular, asociar un vehículo, verificar duplicados e importar un CSV. Probar también la edición, la baja y la validación de un operador con credenciales ficticias.
