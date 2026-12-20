import './App.css'
import Home from './page/Home.jsx'
import Navbar from './page/Navbar.jsx'
import Profile from './page/Profile.jsx'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Home />
        <Profile />
      </main>
    </div>
  )
}

export default App
