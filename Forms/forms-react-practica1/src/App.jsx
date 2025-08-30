import { FormProvider } from "./context/formContext"
import MyForm from "./components/myForm"
import EntriesList from "./components/entriesLIst"

function App() {
  

  return (
    <FormProvider>
      <div>
        <MyForm />
        <EntriesList />
      </div>
    </FormProvider>
  )
}

export default App
