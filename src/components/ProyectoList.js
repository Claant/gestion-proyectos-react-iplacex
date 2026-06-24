import React from "react";
import "../styles/ProyectoList.css";

function ProyectoList({ proyectos, onDelete }) {
  return (
    <>
      {proyectos.map((p) => (
        <React.Fragment key={p.id}>
          <div className="proyecto-card">
            <h3>{p.nombre}</h3>
            <p>{p.descripcion}</p>
            <small>Probando AXIOS: {p.extra}</small>
            <button onClick={() => onDelete(p.id)}>Eliminar</button>
          </div>
        </React.Fragment>
      ))}
    </>
  );
}

export default ProyectoList;
