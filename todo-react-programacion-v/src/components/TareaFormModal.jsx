import { useEffect, useRef, useState } from 'react';

export default function TareaFormModal({ open, onClose, onSubmit, initialData }) {
  const [nombre, setNombre] = useState(initialData?.NombreTarea || '');
  const [responsable, setResponsable] = useState(initialData?.Resposable || '');
  const [submitting, setSubmitting] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    setNombre(initialData?.NombreTarea || '');
    setResponsable(initialData?.Resposable || '');
  }, [initialData]);

  useEffect(() => {
    if (!modalRef.current) return;
    const el = modalRef.current;
    let instance = null;
    if (open) {
      // Bootstrap Modal API
      instance = window.bootstrap ? window.bootstrap.Modal.getOrCreateInstance(el) : null;
      instance && instance.show();
    } else {
      instance = window.bootstrap ? window.bootstrap.Modal.getOrCreateInstance(el) : null;
      instance && instance.hide();
    }
    return () => {};
  }, [open]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!nombre.trim() || !responsable.trim()) return;
    setSubmitting(true);
    try {
      await onSubmit({ NombreTarea: nombre.trim(), Resposable: responsable.trim() });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal fade" tabIndex="-1" ref={modalRef}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{initialData ? 'Editar tarea' : 'Nueva tarea'}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Nombre de la tarea</label>
                <input className="form-control" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Responsable</label>
                <input className="form-control" value={responsable} onChange={(e) => setResponsable(e.target.value)} required />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>Cancelar</button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


