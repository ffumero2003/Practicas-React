// src/components/MyForm.jsx
import { useForm } from "react-hook-form";
import { useFormStore } from "../context/FormContext";

export default function MyForm() {
  const { addEntry } = useFormStore();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { nombre: "", email: "" }
  });

  const onSubmit = (data) => {
    addEntry({ id: Date.now(), ...data });
    reset(); // limpia el formulario
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
      <h2>Formulario</h2>

      <label>
        Nombre
        <input
          {...register("nombre", { required: "El nombre es obligatorio" })}
          placeholder="Tu nombre"
        />
      </label>
      {errors.nombre && <small style={{ color: "red" }}>{errors.nombre.message}</small>}

      <label>
        Email
        <input
          type="email"
          {...register("email", {
            required: "El email es obligatorio",
            pattern: { value: /^\S+@\S+$/i, message: "Formato inválido" }
          })}
          placeholder="tu@email.com"
        />
      </label>
      {errors.email && <small style={{ color: "red" }}>{errors.email.message}</small>}

      <button type="submit">Guardar</button>
    </form>
  );
}
