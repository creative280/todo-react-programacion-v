import { useEffect, useRef } from 'react';

export default function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmText = 'Confirmar' }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (!modalRef.current) return;
    const el = modalRef.current;
    let instance = null;
    if (open) {
      instance = window.bootstrap ? window.bootstrap.Modal.getOrCreateInstance(el) : null;
      instance && instance.show();
    } else {
      instance = window.bootstrap ? window.bootstrap.Modal.getOrCreateInstance(el) : null;
      instance && instance.hide();
    }
    return () => {};
  }, [open]);

  return (
    <div className="modal fade" tabIndex="-1" ref={modalRef}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p>{message}</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="button" className="btn btn-danger" onClick={onConfirm}>{confirmText}</button>
          </div>
        </div>
      </div>
    </div>
  );
}


