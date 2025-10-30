# Gestión de Tareas – Frontend (React + Vite + Bootstrap)

Aplicación frontend que consume el API público `https://apiciaf.posnube.xyz/api/` para gestionar tareas: listar, crear, editar, borrar y cambiar estado.

## Requisitos
- Node.js 18+
- npm 9+

## Instalación y ejecución
```bash
npm install
npm run dev
```
Abre la URL local que te indique Vite.

## Configuración
- Bootstrap se incluye por CDN en `index.html`.
- En desarrollo se usa un proxy en `vite.config.js` para evitar CORS:
```js
server: {
  proxy: {
    '/api': {
      target: 'https://apiciaf.posnube.xyz',
      changeOrigin: true,
      secure: false,
    },
  },
}
```
- El helper HTTP usa `'/api'` en dev y la URL pública en build.

## Estructura principal
- `src/pages/TareasPage.jsx`: tabla, formulario de creación, acciones.
- `src/components/TareaFormModal.jsx`: modal para crear/editar.
- `src/components/ConfirmDialog.jsx`: confirmación de borrado.
- `src/services/http.js`: `buildUrl`, `getJson` y base URL.
- `src/services/tareasApi.js`: funciones de consumo del API.

## Modelo de datos (respuesta del API)
```json
{
  "id": 123,
  "NombreTarea": "Enviar informe",
  "Resposable": "Alejandro",
  "estado": 1
}
```
Notas:
- `estado` es clave foránea a `estados.id`. En producción alternamos 1 ↔ 2.

## Endpoints del API
Base: `https://apiciaf.posnube.xyz/api` (en dev usa `/api`). Todos son GET.

- Listar tareas
  - `GET /tareas`
- Obtener tarea por id
  - `GET /tarea/{id}`
- Crear tarea
  - `GET /creart/{responsable}/{tarea}`
- Editar tarea
  - `GET /editar/{id}/{NombreTarea}/{Resposable}`
- Borrar tarea
  - `GET /borrarT/{id}`
- Cambiar estado
  - `GET /estado/{id}/{estado}`

Importante: los segmentos van codificados con `encodeURIComponent` (espacios, tildes, etc.).

## Ejemplos con curl
```bash
# Listar
curl "https://apiciaf.posnube.xyz/api/tareas"

# Obtener por id
curl "https://apiciaf.posnube.xyz/api/tarea/103"

# Crear (responsable y tarea codificados)
curl "https://apiciaf.posnube.xyz/api/creart/Alejandro/Enviar%20Parcial%20de%20Programacion%20V"

# Editar
curl "https://apiciaf.posnube.xyz/api/editar/103/Enviar%20Parcial%20Programacion/Alejandro%20Taborda%20S"

# Borrar
curl "https://apiciaf.posnube.xyz/api/borrarT/103"

# Cambiar estado (1 activa, 2 inactiva)
curl "https://apiciaf.posnube.xyz/api/estado/103/2"
```

## Uso dentro del código
```js
import { listarTareas, crearTarea, editarTarea, borrarTarea, cambiarEstado } from './src/services/tareasApi';

const tareas = await listarTareas();
await crearTarea('Alejandro', 'Nueva tarea');
await editarTarea(103, 'Nombre actualizado', 'William');
await cambiarEstado(103, 2);
await borrarTarea(103);
```

## Flujo en la UI
- Crear tarea: formulario en la tarjeta izquierda.
- Editar: botón "Editar" por fila abre modal.
- Cambiar estado: alterna 1 ↔ 2 y actualiza la tabla.
- Borrar: abre confirmación y elimina en éxito.
- Recargar: reconsulta el listado.

## Build producción
```bash
npm run build
npm run preview
```

## Notas
- El backend expone acciones por GET; no enviar cuerpos JSON.
- Si el backend devuelve `{ estado: 'no' }`, la UI mostrará un mensaje de error.


Presentado por: Alejandro Taborda Sepulveda
VII Semestre - Ingenieria de Software