import React, { useState, useEffect } from "react"; // para manejar estados y ciclos de vida.
import ProyectoForm from "../components/ProyectoForm"; // para agregar los proyectos 
import ProyectoList from "../components/ProyectoList"; // muestra la lista de proyectos
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore"; // para trabajar con bases de datos
import { db } from "../services/firebase";
import "../styles/ProyectoView.css"


function ProyectosView() { // debe llamarse igual que la vista
  const [proyectos, setProyectos] = useState([]); // proyectos que es una array que guarda los proyectos y setProyectos los actualiza.
  const [showForm, setShowForm] = useState(false); // showForm booleano que indica si mostrar el formulario
                                                   // inicialmente el false hace que el formulario se muestro oculto

  // useEffect cargar proyectos desde Firestore al iniciar, se le llama ciclo de vida y se ejecuta una sola vez al montar.
  // getDocs(collection(db, "proyectos")) → obtiene todos los proyectos guardados en Firestore.
  // snapshot.docs.map(...) → transforma cada documento en un objeto con:
  // id → el ID del documento en Firestore.
  // ...doc.data() → los datos del proyecto (nombre, descripción, etc.).
  // setProyectos(...) → guarda esos proyectos en el estado.
  
  
  useEffect(() => {
    const fetchProyectos = async () => {
      const snapshot = await getDocs(collection(db, "proyectos"));
      setProyectos(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchProyectos();
  }, []);

  // Funcion para agregar proyectos
  // Recibe un proyecto nuevo desde ProyectoForm.
  // Lo agrega al array de proyectos (...proyectos mantiene los anteriores).
  // Cierra el formulario (setShowForm(false)).
  
  
  const handleAdd = (proyecto) => {
    setProyectos([...proyectos, proyecto]);
    setShowForm(false); // ocultar formulario después de guardar
  };

  // funcion eliminar proyecto con Firestore
  // Recibe el id del proyecto a eliminar.
  // deleteDoc(doc(db, "proyectos", id)) → borra el documento en Firestore.
  // filter(...) → actualiza el estado quitando ese proyecto de la lista.

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "proyectos", id));
    setProyectos(proyectos.filter(p => p.id !== id));
  };

  // renderizado condicional
  // Muestra el título.
  // Botón que alterna showForm → si está true, lo pone en false, y viceversa.
  // El texto del botón cambia dinámicamente:
  // Si showForm es true → “Cerrar Formulario”.
  // Si false → “Agregar Proyecto”.
  // Renderiza el formulario solo si showForm es true.
  // Pasa la función handleAdd como prop para que el formulario pueda agregar proyectos.
  return (
    <div>
      <h1>Gestión de Proyectos</h1>
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cerrar Formulario" : "Agregar Proyecto"}
      </button>

      {showForm && <ProyectoForm onAdd={handleAdd} />} 

      {proyectos.length === 0 ? (
        <p>No hay proyectos</p>
      ) : (
        <ProyectoList proyectos={proyectos} onDelete={handleDelete} />
      )}
    </div>
  );
}
// Si no hay proyectos (length === 0) → muestra el mensaje "No hay proyectos".
// Si hay proyectos → renderiza ProyectoList con:
// proyectos → la lista actual.
// onDelete → la función para eliminar proyectos.



export default ProyectosView;
