import React from "react";

const Carta = () => {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img
        src="https://via.placeholder.com/150"
        className="card-img-top"
        alt="Imagen de ejemplo"
      />
      <div className="card-body">
        <h5 className="card-title">Título de la Carta</h5>
        <p className="card-text">
          Este es un ejemplo de cómo se ve una tarjeta utilizando las clases
          estándar de Bootstrap.
        </p>
        <a href="#" className="btn btn-primary">
          Ver más detalles
        </a>
      </div>
    </div>
  );
};

export default Carta;
