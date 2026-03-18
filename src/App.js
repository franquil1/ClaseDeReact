import { useState } from "react";
import "./App.css";

const tareasIniciales = [];

export default function App() {
  const [tareas, setTareas] = useState(tareasIniciales);
  const [valorInput, setValorInput] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [textoNuevaTarea, setTextoNuevaTarea] = useState("");

  const tareasCompletadas = tareas.filter((t) => t.completada).length;
/* funcion para alternar entre completada e incompleta */
  const manejarToggle = (id) => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );
  };
/* funcion para eliminar tareas */
  const manejarEliminar = (id) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };
/* funcioin para agregar tareas */
  const manejarAgregarTarea = () => {
    const texto = textoNuevaTarea.trim();
    if (!texto) return;
    setTareas((prev) => [
      ...prev,
      { id: Date.now(), texto, completada: false },
    ]);
    setTextoNuevaTarea("");
    setMostrarModal(false);
  };

  return (
    <>
      <div className="contenedor-principal">

        {/* Contador */}
        <div className="seccion-contador">
          <p>Tareas completadas</p>
          <div>
            <span className="numero-resaltado">{tareasCompletadas}</span>
            <span style={{ color: "#9ca3af", fontWeight: 700, fontSize: 18 }}> de </span>
            <span className="numero-total">{tareas.length} TODOs</span>
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="barra-progreso">
          <div
            className="relleno-progreso"
            style={{ width: tareas.length ? `${(tareasCompletadas / tareas.length) * 100}%` : "0%" }}
          />
        </div>

        {/* Input rápido */}
        <div className="fila-input">
          <input
            placeholder="Agrega una tarea"
            value={valorInput}
            onChange={(e) => setValorInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && valorInput.trim()) {
                setTareas((prev) => [
                  ...prev,
                  { id: Date.now(), texto: valorInput.trim(), completada: false },
                ]);
                setValorInput("");
              }
            }}
          />
        </div>

        {/* Lista de tareas */}
        <div className="lista-tareas">
          {tareas.length === 0 ? (
            <div className="estado-vacio">
              <div className="icono-festejo">😊</div>
              <p>No hay tareas por hacer echate a dormir</p>
            </div>
          ) : (
            tareas.map((tarea) => (
              <div key={tarea.id} className={`elemento-tarea${tarea.completada ? " tarea-completada" : ""}`}>
                <div
                  className={`caja-seleccion${tarea.completada ? " seleccionada" : ""}`}
                  onClick={() => manejarToggle(tarea.id)}
                >
                  <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
                    <path d="M1.5 5L5 8.5L11.5 1.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="texto-tarea">{tarea.texto}</span>
                <button className="boton-eliminar" onClick={() => manejarEliminar(tarea.id)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Botón flotante */}
        <button className="boton-flotante" onClick={() => setMostrarModal(true)}>+</button>
      </div>

      {/* Modal */}
      {mostrarModal && (
        <div className="fondo-modal" onClick={(e) => e.target === e.currentTarget && setMostrarModal(false)}>
          <div className="cuadro-modal">
            <h3>Escribe tu nueva tarea</h3>
            <textarea
              placeholder="Anota tu tarea"
              value={textoNuevaTarea}
              onChange={(e) => setTextoNuevaTarea(e.target.value)}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); manejarAgregarTarea(); }
              }}
            />
            <div className="acciones-modal">
              <button className="boton-cancelar" onClick={() => { setMostrarModal(false); setTextoNuevaTarea(""); }}>
                Cancelar
              </button>
              <button className="boton-anadir" onClick={manejarAgregarTarea}>Añadir</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}