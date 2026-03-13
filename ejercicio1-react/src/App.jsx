import React from "react";
import "./App.css";

// Importamos los 20 modulos solicitados
import Acordion from "./components/Acordion";
import Alerta from "./components/Alerta";
import Badge from "./components/Badge";
import BarraProgreso from "./components/BarraProgreso";
import Boton from "./components/Boton";
import Breadcrumb from "./components/Breadcrumb";
import Buscador from "./components/Buscador";
import Carrousel from "./components/Carrousel";
import Carta from "./components/Carta";
import Checkbox from "./components/Checkbox";
import Footer from "./components/Footer";
import Formulario from "./components/Formulario";
import Input from "./components/Input";
import ListGroup from "./components/ListGroup";
import Modale from "./components/Modale";
import Navbar from "./components/Navbar";
import RadioButton from "./components/RadioButton";
import Select from "./components/Select";
import Spinners from "./components/Spinners";
import Titulo from "./components/Titulo";

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <Titulo />
        <hr />

        <div className="row">
          <div className="col-md-6">
            <h3>Elemento de formulario</h3>
            <Input />
            <Select />
            <Checkbox />
            <RadioButton />
            <Buscador />
            <Formulario />
          </div>

          <div className="col-md-6">
            <h3>Componentes Visuales</h3>
            <Alerta />
            <Boton />
            <Badge />
            <BarraProgreso />
            <Spinners />
          </div>

          <hr />
        </div>

        <div className="my-4">
          <h3>Navegacion y Estructura</h3>
          <Breadcrumb />
          <ListGroup />
          <Acordion />
          <Carta />
          <Carrousel />
          <Modale />
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default App;
