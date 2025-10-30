import { buildUrl, getJson } from './http';

export async function listarTareas() {
  const url = buildUrl('tareas');
  return getJson(url);
}

export async function obtenerTarea(id) {
  const url = buildUrl('tarea', [id]);
  const arr = await getJson(url);
  return Array.isArray(arr) && arr.length > 0 ? arr[0] : null;
}

export async function crearTarea(responsable, tarea) {
  const url = buildUrl('creart', [responsable, tarea]);
  return getJson(url);
}

export async function editarTarea(id, nombreTarea, responsable) {
  const url = buildUrl('editar', [id, nombreTarea, responsable]);
  return getJson(url);
}

export async function borrarTarea(id) {
  const url = buildUrl('borrarT', [id]);
  return getJson(url);
}

export async function cambiarEstado(id, estado) {
  const url = buildUrl('estado', [id, estado]);
  return getJson(url);
}


