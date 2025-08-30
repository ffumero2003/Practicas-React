import { useForm } from "react-hook-form";
import { useFormStore } from "../context/formContext";

export default function MyForm(){
  const { addEntry } = useFormStore();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { nombre: "", apellido: "", correo: "", password: ""}
  });
 
  const onSubmit = (data) => {
    addEntry({ id: Date.now(), ...data})
    reset();
  }

  return(
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center items-center">
      <h1>Formulario</h1>

      <label>
        Nombre
        <input 
          {...register("nombre", 
            { required: "El nombre es obligatorio",
              minLength: {value: 2, message: "Minimo 2 chars"},
              maxLength: {value: 12, message: "Max 12 chars"}
            })}
          placeholder="Nombre"
        />
      </label>
      {errors.nombre && <small className="text-red-500">{errors.nombre.message}</small>}

      <label>
        Apellido
        <input 
        {...register("apellido", 
          { required: "El apellido es obligatorio",
              minLength: {value: 2, message: "Minimo 3 chars"},
              maxLength: {value: 12, message: "Max 18 chars"}
            })}
        />
      </label>
      {errors.apellido && <small className="text-red-500">{errors.apellido.message}</small>}


      <label>
        Correo
        <input 
        type="email"
        {...register("correo", 
          { required: "El correo es obligatorio",
              pattern: { value: /^\S+@\S+$/i, message: "Formato inválido" }
            })}
        placeholder="email@mail.com"
        />
      </label>
      {errors.email && <small style={{ color: "red" }}>{errors.email.message}</small>}


      <label>
        Password
        <input 
        type="password"
        {...register("password", 
          { required: "El password es obligatorio",
              minLength: {value: 2, message: "Minimo 3 chars"},
              maxLength: {value: 12, message: "Max 18 chars"}
            })}
        placeholder="password"
        />
      </label>
      {errors.password && <small style={{ color: "red" }}>{errors.password.message}</small>}

      <button type="submit">Guardar</button>

    </form>
  )
}