import { useFormStore } from "../context/formContext";

export default function EntriesList(){
  const {entries, clearAll } = useFormStore()

  return(
    <section className="flex justify-center items-center">
      <div className="flex justify-between">
        <h3>Entradas Guardadas</h3>
        <button onClick={clearAll}>Limpiar</button>
      </div>

      {!entries.length && <p>No hay nada que enseñar</p>}

      {entries.map(e => (
        <div key={e.id}>
          <p><b>Nombre: </b>{e.nombre}</p>
          <p><b>Apellido: </b>{e.apellido}</p>
          <p><b>Correo: </b>{e.correo}</p>
          <p><b>Contraseña: </b>{"•".repeat((e.password || "").length)}</p>
        </div>
      ))}

    </section>
  )
}