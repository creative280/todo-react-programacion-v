import { useEffect, useMemo, useState } from 'react';
import { listarTareas, crearTarea, editarTarea, borrarTarea, cambiarEstado } from '../services/tareasApi';
import TareaFormModal from '../components/TareaFormModal';
import ConfirmDialog from '../components/ConfirmDialog';

export default function TareasPage() {
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [actionBusyId, setActionBusyId] = useState(null);
  const [crearNombre, setCrearNombre] = useState('');
  const [crearResp, setCrearResp] = useState('');
  const [creating, setCreating] = useState(false);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await listarTareas();
      setTareas(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message || 'Error cargando tareas');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setEditItem(null);
    setShowForm(true);
  }
  function openEdit(item) {
    setEditItem(item);
    setShowForm(true);
  }
  function closeForm() {
    setShowForm(false);
  }

  async function handleSubmitForm(values) {
    try {
      if (editItem) {
        await editarTarea(editItem.id, values.NombreTarea, values.Resposable);
      } else {
        await crearTarea(values.Resposable, values.NombreTarea);
      }
      closeForm();
      await load();
    } catch (e) {
      alert(e.message || 'Error guardando');
    }
  }

  async function handleCrear(e) {
    e.preventDefault();
    if (!crearNombre.trim() || !crearResp.trim()) return;
    setCreating(true);
    try {
      await crearTarea(crearResp.trim(), crearNombre.trim());
      setCrearNombre('');
      setCrearResp('');
      await load();
    } catch (e) {
      alert(e.message || 'Error al crear tarea');
    } finally {
      setCreating(false);
    }
  }

  async function handleToggleEstado(item) {
    setActionBusyId(item.id);
    try {
      const nuevo = Number(item.estado) === 1 ? 2 : 1; // la FK espera ids válidos en tabla estados
      await cambiarEstado(item.id, nuevo);
      setTareas((prev) => prev.map((t) => (t.id === item.id ? { ...t, estado: nuevo } : t)));
    } catch (e) {
      alert(e.message || 'Error cambiando estado');
    } finally {
      setActionBusyId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!confirmDelete) return;
    setActionBusyId(confirmDelete.id);
    try {
      await borrarTarea(confirmDelete.id);
      setTareas((prev) => prev.filter((t) => t.id !== confirmDelete.id));
      setConfirmDelete(null);
    } catch (e) {
      alert(e.message || 'Error al borrar');
    } finally {
      setActionBusyId(null);
    }
  }

  const hasData = useMemo(() => tareas && tareas.length > 0, [tareas]);

  return (
    <div className="container py-4">
      <h1 className="mb-4">Gestión de Tareas</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Crear nueva tarea</h5>
              <form onSubmit={handleCrear}>
                <div className="mb-3">
                  <label className="form-label">Nombre de la tarea</label>
                  <input className="form-control" placeholder="Ej: Enviar Parcial de Programacion V" value={crearNombre} onChange={(e) => setCrearNombre(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Responsable</label>
                  <input className="form-control" placeholder="Ej: Alejandro" value={crearResp} onChange={(e) => setCrearResp(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-outline-primary" disabled={creating}>{creating ? 'Creando...' : 'Crear'}</button>
              </form>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-8">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <h5 className="m-0">Listado de tareas</h5>
            <button className="btn btn-sm btn-outline-secondary" onClick={load}>Recargar</button>
          </div>
          {loading && <div className="text-muted">Cargando...</div>}
          {!loading && !hasData && <div className="alert alert-info">No hay tareas</div>}
          {hasData && (
            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead>
                  <tr>
                    <th style={{width: 80}}>ID</th>
                    <th>Nombre</th>
                    <th>Responsable</th>
                    <th style={{width: 120}}>Estado</th>
                    <th style={{width: 260}}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {tareas.map((t) => (
                    <tr key={t.id}>
                      <td>{t.id}</td>
                      <td>{t.NombreTarea}</td>
                      <td>{t.Resposable}</td>
                      <td>
                        {Number(t.estado) === 1 ? (
                          <span className="badge text-bg-success">Activa</span>
                        ) : (
                          <span className="badge text-bg-secondary">Inactiva</span>
                        )}
                      </td>
                      <td>
                        <div className="btn-group" role="group">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => openEdit(t)}>
                            Editar
                          </button>
                          <button
                            className="btn btn-sm btn-outline-warning"
                            onClick={() => handleToggleEstado(t)}
                            disabled={actionBusyId === t.id}
                          >
                            Cambiar estado
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => setConfirmDelete(t)}
                            disabled={actionBusyId === t.id}
                          >
                            Borrar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <TareaFormModal
        open={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleSubmitForm}
        initialData={editItem}
      />

      <ConfirmDialog
        open={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Confirmar borrado"
        message={confirmDelete ? `¿Seguro que deseas borrar la tarea "${confirmDelete.NombreTarea}"?` : ''}
        confirmText="Borrar"
      />
    </div>
  );
}


