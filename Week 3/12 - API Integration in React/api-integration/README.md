# API Integration in React

This React + Vite exercise demonstrates how a client application communicates with an external API to retrieve and display data.

## What Is API Integration?

An **Application Programming Interface (API)** defines how applications exchange data. API integration means connecting a frontend application, such as React, to a backend service or public API so the application can read or modify remote data.

A typical flow is:

1. The React component renders and sends an HTTP request.
2. The API receives the request and processes it.
3. The API returns a response, usually in JSON format.
4. React stores the response in state and renders it to the user.

## What Is an API Call?

An API call is a request sent to an API endpoint. The browser's `fetch()` function can make calls using HTTP methods such as:

- `GET` - retrieve data
- `POST` - create data
- `PUT` or `PATCH` - update data
- `DELETE` - remove data

For this example, we use the public JSONPlaceholder API. Its users endpoint is:

```text
https://jsonplaceholder.typicode.com/users
```

## Fetch Users with JavaScript

This basic example sends a `GET` request and returns the parsed JSON response:

```javascript
async function fetchUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  const users = await response.json()
  console.log(users)

  return users
}

fetchUsers()
```

`fetch()` returns a Promise. `await` pauses the function until the response arrives, and `response.json()` converts the JSON response body into a JavaScript array of objects.

## Fetch Users in a React Component

API calls can be performed inside a `useEffect` hook because they are side effects. The component should also track loading and error states.

## React Concepts Used in This Example

This project combines API integration with concepts from the earlier React lectures:

- **Components** - `App` and `UserCard` split the interface into reusable parts.
- **Props** - `App` passes each API user object to `UserCard`.
- **State** - `useState` tracks users, search input, loading, errors, and refresh actions.
- **Events** - click and change handlers respond to button and input interactions.
- **Controlled forms** - the search input is controlled by React state.
- **Lists** - `filteredUsers.map()` renders one card for every matching user.
- **Keys** - each `UserCard` uses `user.id` as a stable React key.
- **Conditional rendering** - loading, error, empty, and result interfaces show only when needed.
- **Side effects** - `useEffect` fetches the API data after the component renders.
- **Cleanup** - `AbortController` cancels an unfinished request when the effect is cleaned up or refreshed.

```jsx
import { useEffect, useState } from 'react'

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users',
        )

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`)
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  if (loading) return <p>Loading users...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))}
    </ul>
  )
}

export default Users
```

The empty dependency array (`[]`) tells React to run this effect once, after the component mounts.

## Example API Response

A user returned by the users endpoint has a structure similar to:

```json
{
  "id": 1,
  "name": "Leanne Graham",
  "username": "Bret",
  "email": "Sincere@april.biz"
}
```

## Running the Project

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Useful Follow-Up Exercises

- Add a loading skeleton instead of text.
- Display an error message when the API fails.
- Search users by name.
- Create a details page for a selected user.
- Replace `fetch()` with Axios for a project that uses interceptors or cancellation.
