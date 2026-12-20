import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContextObject.jsx'

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <nav className="navbar">
      <span className="brand">Context API Lab</span>
      <button type="button" className="theme-button" onClick={toggleTheme}>
        {theme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
      </button>
    </nav>
  )
}

export default Navbar