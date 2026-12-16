// Components are reusable pieces of UI that can be used throughout your application. They can be functional or class-based, 
// but functional components are more common in modern React development.

import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import './App.css'

function App() {
  return (

    <>
    <Navbar />
    <h2>Welcome to My React App</h2>
    <Header />
    <Footer />
    </>
  )
}

export default App
