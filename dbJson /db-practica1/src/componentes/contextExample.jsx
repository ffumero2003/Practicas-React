import { useContext } from "react"
import DataContext from "../context/dataContext"

const PruebaContext = () => {
  const ctx = useContext(DataContext)

  return (
    <>
      {ctx.valor3.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </>
  )
}

export default PruebaContext
