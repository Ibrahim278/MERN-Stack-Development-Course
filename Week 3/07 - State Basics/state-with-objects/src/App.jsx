import { useState } from 'react'
import './App.css'

const initialProfile = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  address: {
    city: 'London',
  },
}

function App() {
  const [profile, setProfile] = useState(initialProfile)

  function handleProfileChange(event) {
    const { name, value } = event.target

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value,
    }))
  }

  function handleCityChange(event) {
    const { value } = event.target

    setProfile((previousProfile) => ({
      ...previousProfile,
      address: {
        ...previousProfile.address,
        city: value,
      },
    }))
  }

  return (
    <main className="profile-app">
      <h1>State with Objects</h1>
      <p className="intro">
        Edit the fields to update properties in an object held in React state.
      </p>

      <section className="profile-form" aria-label="Edit profile">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={profile.name}
          onChange={handleProfileChange}
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={profile.email}
          onChange={handleProfileChange}
        />

        <label htmlFor="city">City</label>
        <input
          id="city"
          name="city"
          type="text"
          value={profile.address.city}
          onChange={handleCityChange}
        />
      </section>

      <section className="profile-preview" aria-live="polite">
        <h2>Profile preview</h2>
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>City:</strong> {profile.address.city}</p>
      </section>

      <button
        className="reset-button"
        type="button"
        onClick={() => setProfile(initialProfile)}
      >
        Reset profile
      </button>
    </main>
  )
}

export default App
