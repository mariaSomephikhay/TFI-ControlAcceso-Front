# Acceso · Frontend de estacionamiento

Aplicación React con TypeScript y Vite para [TFI-ControlAcceso-API](https://github.com/mariaSomephikhay/TFI-ControlAcceso-API). Es un proyecto independiente. El prototipo HTML está en [design/index.html](design/index.html) y usa datos ilustrativos. La aplicación React obtiene los registros de Java.

## Desarrollo

Usar Node 24 y Yarn Classic 1.22.22. Desde la raíz del repositorio, ejecutar en PowerShell

```powershell
yarn install --frozen-lockfile
yarn dev
```

Abrir [el panel local](http://localhost:5173). Para consultar o modificar datos, iniciar también la API en el puerto 8080. Los cambios realizados desde la pantalla se guardan en la base que esté usando esa API.

El proxy de Vite convierte `/api/patentes` en `http://127.0.0.1:8080/patentes`. Si Java escucha en otro puerto, copiar `.env.example` en `.env.local`, ajustar `API_TARGET` y reiniciar Vite. Las variables `VITE_*` son públicas. No incluir secretos.

## Estructura

- `src/routes` y `src/layouts` definen la navegación y la estructura del panel.
- `src/pages` y `src/components` presentan los registros y formularios.
- `src/hooks` administra consultas y estado de interfaz. React Query actualiza los listados afectados después de cada operación.
- `src/models` conserva los nombres y tipos de los contratos de Java.
- `src/services/interfaces` define `ICarService`, `IPersonService` e `IOperatorService`. Sus implementaciones reciben el cliente HTTP en el constructor. El archivo `src/services/index.ts` conecta cada interfaz con su implementación.
- `src/utils` contiene la conversión de los formularios, búsquedas y cálculos de fechas.
- `tests` cubre los datos enviados, las rutas y la presentación de registros.

## Operaciones

Contratos revisados contra `master` de la API en `1f7c87e`.

| Función | Método y ruta | Datos |
| --- | --- | --- |
| Titulares | GET /people, GET /people/{id} | Nombre, apellido, documento y correo |
| Alta de titular | POST /people | firstName, lastName, nationalId, email opcional |
| Vehículos | GET /patentes, GET /patentes/{id} | id, numero, createdAt, updatedAt |
| Alta de vehículo | POST /patentes | numero, personId, description opcional |
| Edición y baja | PUT /patentes/{id}, DELETE /patentes/{id} | PUT recibe solo numero. DELETE no lleva cuerpo |
| Importación | POST /patentes/importar | Multipart con archivo y personId. Devuelve cantidad |
| Alta de operador | POST /users/new | username, cardUid, password |
| Validación del operador | POST /users/login | cardUid y password como texto, incluidos ceros iniciales |

Cada titular puede tener varios vehículos. Los operadores usan una tarjeta para identificarse y se gestionan por separado. El servidor valida los patrones de patente y los límites del CSV configurados en Java. El archivo se lee como UTF-8, con una patente por fila y un encabezado opcional `patente`. Todas las filas de una carga corresponden a un mismo titular.

El panel cuenta los registros disponibles. Las altas del mes corresponden a vehículos que siguen registrados y a su fecha de creación. No se deducen ingresos, salidas ni ocupación del estacionamiento.

## Límites actuales

La consulta de patentes omite titular y descripción. El servidor admite el alta y el login de operadores, pero carece de listado de operadores y de endpoints de movimientos e historial. El login comprueba las credenciales y responde con texto. El panel no emite tokens ni restringe la navegación como si existiera una sesión. La API acumula los intentos fallidos y puede bloquear al operador al tercero.

Antes de exponer el panel, resolver el almacenamiento de contraseñas y la autorización de operaciones en Java. Para una publicación, servir `dist` con retorno a `index.html` para las rutas de React y un proxy inverso para `/api`. El proxy de Vite solo funciona en desarrollo y en la vista previa local.

## Verificación

```powershell
yarn lint
yarn test
yarn build
yarn preview
```

Las pruebas de Vitest usan un adaptador HTTP de prueba y no requieren MySQL. Para comprobar la integración en un navegador, usar una base de prueba independiente, crear un titular, asociar un vehículo, verificar duplicados e importar un CSV. Probar también la edición, la baja y la validación de un operador con credenciales ficticias.
