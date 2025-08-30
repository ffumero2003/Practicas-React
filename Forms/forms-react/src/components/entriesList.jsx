// src/components/EntriesList.jsx
import { useFormStore } from "../context/FormContext";

export default function EntriesList() {
  const { entries, clearAll } = useFormStore();

  return (
    <section style={{ marginTop: 16, maxWidth: 480 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Entradas guardadas</h3>
        <button onClick={clearAll}>Limpiar todo</button>
      </div>

      {!entries.length && <p>No hay entradas aún.</p>}

      {entries.map(e => (
        <article key={e.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 8, marginTop: 8 }}>
          <p><b>Nombre:</b> {e.nombre}</p>
          <p><b>Email:</b> {e.email}</p>
        </article>
      ))}
    </section>
  );
}
