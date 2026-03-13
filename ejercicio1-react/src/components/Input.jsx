import React from "react";

function Input() {
  return (
    <div className="mb-3">
      <label className="form-label">Nombre de usuario</label>
      <input
        type="text"
        className="form-control"
        placeholder="Ej: Juan Pérez"
      />
    </div>
  );
}

export default Input;
