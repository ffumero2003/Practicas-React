// src/App.jsx
import { FormProvider } from "./context/FormContext";
import MyForm from "./components/MyForm";
import EntriesList from "./components/EntriesList";

export default function App() {
  return (
    <FormProvider>
      <main style={{ padding: 16 }}>
        <h1>RHF + Context (súper simple)</h1>
        <MyForm />
        <EntriesList />
      </main>
    </FormProvider>
  );
}
