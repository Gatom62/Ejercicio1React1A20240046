import React from "react";

const Formulario = () => {
  return (
    <form className="p-3 border rounded">
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" className="form-control" />
      </div>
      <button type="submit" className="btn btn-primary">
        Enviar
      </button>
    </form>
  );
};

export default Formulario;
