
import './App.css'
import Footer from './components/Navbar/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import IssuseMangmant from './components/IssuseManagemant/IssuseMangmant'
import { Suspense } from 'react'

const fatchIssuse = async () =>{
  const result = await fetch("/data.json")
  return result.json()
}

function App() {
  const fetchPromis = fatchIssuse()

  return (
    <>
      <Navbar></Navbar>

      <Suspense fallback={<h1>Loading........</h1>}>
        <IssuseMangmant fetchPromis={fetchPromis}/>
      </Suspense>
    

      <Footer></Footer>


    </>
  )
}

export default App
