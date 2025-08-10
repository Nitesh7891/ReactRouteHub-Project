import { useState } from 'react'
import { Home, Header, Contact, Footer, About ,User} from './Components/index';
import { Outlet } from 'react-router-dom';

function App() {

  return (
    <>
     <Header/>
     <Outlet/>
     <Footer/>
    </>
  )
}

export default App
