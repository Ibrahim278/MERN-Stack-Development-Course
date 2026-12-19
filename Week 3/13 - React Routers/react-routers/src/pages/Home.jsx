import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  function visitAbout() {
    navigate('/about')
  }

  return (
    <section>
      <p className="eyebrow">Overview</p>
      <h1>Dashboard</h1>
      <p>React Router changes the page without refreshing the browser.</p>
      <button type="button" onClick={visitAbout}>
        Visit About
      </button>
    </section>
  )
}

export default Home