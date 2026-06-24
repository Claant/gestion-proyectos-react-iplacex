import React, { useState } from "react";
import SimpleReactValidator from "simple-react-validator";
import axios from "axios";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import "../styles/ProyectoForm.css";


function ProyectoForm({ onAdd }) {
  const [formData, setFormData] = useState({ nombre: "", descripcion: "" });
  const [validator] = useState(new SimpleReactValidator());

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validator.allValid()) {
      // Llamada a API simulada con Axios
      const extraData = await axios.get("https://jsonplaceholder.typicode.com/posts/1");

      const proyecto = {
        nombre: formData.nombre,
        descripcion: formData.descripcion,
        extra: extraData.data.title // dato adicional simulado
      };

      // Guardar en Firestore
      const docRef = await addDoc(collection(db, "proyectos"), proyecto);

      // Pasar proyecto al padre con su id
      onAdd({ id: docRef.id, ...proyecto });

      // Resetear formulario
      setFormData({ nombre: "", descripcion: "" });
      validator.hideMessages();
    } else {
      validator.showMessages();
    }
  };

return (
  <form className="proyecto-form" onSubmit={handleSubmit}>
    <div>
      <label>Nombre del Proyecto:</label>
      <input
        type="text"
        value={formData.nombre}
        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
        onBlur={() => validator.showMessageFor("nombre")}
      />
      <span className="error">
        {validator.message("nombre", formData.nombre, "required")}
      </span>
    </div>

    <div>
      <label>Descripción:</label>
      <textarea
        value={formData.descripcion}
        onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
        onBlur={() => validator.showMessageFor("descripcion")}
      />
      <span className="error">
        {validator.message("descripcion", formData.descripcion, "required|min:10")}
      </span>
    </div>

    <button type="submit">Guardar Proyecto</button>
  </form>
);

}

export default ProyectoForm;
