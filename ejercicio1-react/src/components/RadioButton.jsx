import React from "react";

function RadioButton() {
  return (
    <div className="form-check">
      <input
        className="form-check-input"
        type="radio"
        name="flexRadio"
        id="radio1"
      />
      <label className="form-check-label" htmlFor="radio1">
        Opción seleccionada
      </label>
    </div>
  );
}

export default RadioButton;
