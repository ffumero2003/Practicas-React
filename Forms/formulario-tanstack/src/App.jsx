import "./App.css";
import { useForm, Field } from "@tanstack/react-form";
import { userSchema } from "./schema/userSchema";

export default function App() {
  const form = useForm({
    defaultValues: { name: "", email: "", password: "" },
    onSubmit: async ({ value }) => {
      console.log("data enviada", value);
      alert("OK ✅");
    },
  });

  const zodValidate = (shape) => ({ value }) => {
    const res = shape.safeParse(value);
    return res.success ? undefined : res.error.issues.map(i => i.message);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="flex flex-col gap-6 max-w-sm mx-auto p-6 border rounded"
    >
      <Field form={form} name="name" validators={{ onChange: zodValidate(userSchema.shape.name) }}>
        {(field) => (
          <div className="flex flex-col gap-2">
            <label>Nombre</label>
            <input
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="border rounded px-3 py-2"
            />
            {field.state.meta.errors.length > 0 && (
              <p className="text-red-500">{field.state.meta.errors[0]}</p>
            )}
          </div>
        )}
      </Field>

      <Field form={form} name="email" validators={{ onChange: zodValidate(userSchema.shape.email) }}>
        {(field) => (
          <div className="flex flex-col gap-2">
            <label>Email</label>
            <input
              type="email"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="border rounded px-3 py-2"
            />
            {field.state.meta.errors.length > 0 && (
              <p className="text-red-500">{field.state.meta.errors[0]}</p>
            )}
          </div>
        )}
      </Field>

      <Field form={form} name="password" validators={{ onChange: zodValidate(userSchema.shape.password) }}>
        {(field) => (
          <div className="flex flex-col gap-2">
            <label>Password</label>
            <input
              type="password"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="border rounded px-3 py-2"
            />
            {field.state.meta.errors.length > 0 && (
              <p className="text-red-500">{field.state.meta.errors[0]}</p>
            )}
          </div>
        )}
      </Field>

      <button
        type="submit"
        disabled={!form.state.isValid || form.state.isSubmitting}
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {form.state.isSubmitting ? "Enviando..." : "Enviar"}
      </button>
    </form>
  );
}
