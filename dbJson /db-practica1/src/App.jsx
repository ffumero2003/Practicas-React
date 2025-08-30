import { useState, useEffect, useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DataContext from './context/dataContext'
import PruebaContext from './componentes/contextExample'


function App() {
  const [libros, setLibros] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const info = async() => {
      try{
        // const res = await fetch("http://localhost:3000/libros")
        const [librosRes, categoriaRes] = await Promise.all([
          fetch("http://localhost:3000/libros?_expand=autor"),
          fetch("http://localhost:3000/categorias")
        ])
        if (!librosRes.ok || !categoriaRes.ok){
          throw new Error("No carga")
        }
        const librosData = await librosRes.json()
        const categoriasData = await categoriaRes.json()

        const librosConCategorias = librosData.map((book) => ({
          ...book,
          categorias: book.categoriasIds.map(
            (id) => categoriasData.find((cat) => Number(cat.id) === id)?.nombre
          )
        }))

        setLibros(librosConCategorias)
      } catch(error) {
        setError(setError.message)
        console.error(error)
      } finally{
        setLoading(false)
      }
    }

    info()
  }, [])

  if(loading){
    return(
      <p>loading</p>
    )
  }

  if(error){
    return(
      <p>{error}</p>
    )
  }

  


  return (
    <>
      {/* <ul>
        {libros.map((book) =>(
          <div key={book.id}>
            <h1>{book.nombre}</h1>
            {book.subtitulo && <h3>{book.subtitulo}</h3>}
            <h4>{book.autor?.nombre}</h4>
            <p>Categorias: {book.categorias.join(", ")}</p>
          </div>
        ))}
      </ul> */}
      <PruebaContext />
    </>
  )
}

export default App
