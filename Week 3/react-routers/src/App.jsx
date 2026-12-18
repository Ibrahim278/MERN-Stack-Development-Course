import { NavLink, Outlet, Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Login from './pages/Login'
import UserDetails from './pages/UserDetails'
import './App.css'

function Layout() {
  return (
    <>
      <header className="site-header">
        <NavLink className="brand" to="/" end>
          React Router
        </NavLink>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/users/1?role=All">Users</NavLink>
        </nav>
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </>
  )
}

function NotFound() {
  return (
    <section>
      <p className="eyebrow">404</p>
      <h1>Page Not Found</h1>
    </section>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="users/:id" element={<UserDetails />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App