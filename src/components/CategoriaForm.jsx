import { use, useEffect, useState } from "react";

export default function CategoriaForm({
  onSubmit,
  editing,
  defaultValue,
  onCancel,
}) {
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    if (editing && defaultValue) setNombre(defaultValue.nombre ?? "");
  }, [editing, defaultValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const limpio = (nombre || "").trim();
    if (!limpio) return alert("El nombre de la categora es requerido");

    onSubmit({ nombre: limpio });

    if (!editing) setNombre("");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{editing ? "Editar Categoria" : "Nueva Categoria"}</h3>
      <div className="row">
        <label htmlFor="">Nombre</label>
        <input
          type="text"
          placeholder="Escribe el nombre de la categoria"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>
      <div className="actions">
        <button type="submit">
          {" "}
          {editing ? "Guardar cambios" : "Agregar"}{" "}
        </button>
        {editing && (
          <button type="button" className="secondary" onClick={onCancel}>
            {" "}
            Cancelar{" "}
          </button>
        )}
      </div>
    </form>
  );
}
