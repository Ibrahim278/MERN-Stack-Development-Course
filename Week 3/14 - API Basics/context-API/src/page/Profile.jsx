import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContextObject.jsx'

function Profile() {
  const { theme } = useContext(ThemeContext)

  return (
    <section className="profile-card">
      <div className="avatar" aria-hidden="true">IA</div>
      <div>
        <h2>Student Profile</h2>
        <p>
          This component uses <code>useContext</code> directly and does not
          receive the theme as a prop.
        </p>
        <span className="status">Theme context: {theme}</span>
      </div>
    </section>
  )
}

export default Profile