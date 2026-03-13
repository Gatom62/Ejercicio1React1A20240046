import React from "react";

function Checkbox() {
  return (
    <div className="form-check">
      <input className="form-check-input" type="checkbox" id="check1" />
      <label className="form-check-label" htmlFor="check1">
        Acepto los términos
      </label>
    </div>
  );
}

export default Checkbox;
