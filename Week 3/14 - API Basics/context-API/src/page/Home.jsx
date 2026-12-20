import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContextObject.jsx'

function Home() {
  const { theme } = useContext(ThemeContext)

  return (
    <section className="hero-card">
      <p className="eyebrow">React Context API</p>
      <h1>Share data without prop drilling</h1>
      <p>
        The current theme is <strong>{theme}</strong>. A provider in
        <code>main.jsx</code> makes this value available throughout the app.
      </p>
    </section>
  )
}

export default Home