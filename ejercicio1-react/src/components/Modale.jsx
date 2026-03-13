import React from "react";

function Modale() {
  return (
    <div className="modal d-block position-static" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Aviso</h5>
          </div>
          <div className="modal-body">
            <p>Este es un modal.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modale;
