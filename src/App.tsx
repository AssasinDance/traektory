import { useEffect, useState} from 'react'
import axios from 'axios'
import './App.css'
import CarsList from './components/CarsList'
import AddCar from './components/AddCar'
import Graphic from './components/Graphic'
import type { UserData } from './types'


function App() {
  const [ data, setData ] = useState<UserData | null>(null)

  useEffect(() => {
    axios.get('https://task.tspb.su/test-task/vehicles')
    .then((response) => {
      setData(response.data)
    })
  }, [])

  if (data) {
    
    return (
      <>
        <CarsList data={data} setData={setData}></CarsList>
        <AddCar data={data} setData={setData}></AddCar>
        <Graphic data={data}></Graphic>
      </>
    )
  } else return "Список загружается..."
}

export default App
