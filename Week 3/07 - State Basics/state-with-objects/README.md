# React State with Objects

React state can store objects when several related values belong together. In this example, a profile object contains a name, email, and nested address. Editing the form updates the object and React renders the updated profile preview.

## Initializing Object State

Pass an object to `useState` to set the initial state:

```jsx
import { useState } from 'react';

const initialProfile = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  address: {
    city: 'London',
  },
};

function Profile() {
  const [profile, setProfile] = useState(initialProfile);

  return <p>{profile.name} lives in {profile.address.city}.</p>;
}
```

## Update Object State Immutably

Do not change a state object's properties directly. Instead, create a new object with the updated property and copy the existing properties with the spread syntax:

```jsx
setProfile((previousProfile) => ({
  ...previousProfile,
  name: 'Grace Hopper',
}));
```

For inputs that update different top-level properties, use the input's `name` to select the property:

```jsx
function handleProfileChange(event) {
  const { name, value } = event.target;

  setProfile((previousProfile) => ({
    ...previousProfile,
    [name]: value,
  }));
}
```

```jsx
<input name="name" value={profile.name} onChange={handleProfileChange} />
<input name="email" value={profile.email} onChange={handleProfileChange} />
```

The computed property (`[name]`) updates the matching property while keeping the other profile values.

## Update Nested Objects

Spread syntax only copies one level of an object. To update a nested property, create a new object at each level that changes:

```jsx
function handleCityChange(event) {
  const { value } = event.target;

  setProfile((previousProfile) => ({
    ...previousProfile,
    address: {
      ...previousProfile.address,
      city: value,
    },
  }));
}
```

Copying `previousProfile` preserves properties such as `name` and `email`; copying `previousProfile.address` preserves other address fields.

## Examples in This Project

The app demonstrates:

- Initializing state with a profile object in [`src/App.jsx`](./src/App.jsx).
- Updating top-level `name` and `email` properties with a shared change handler.
- Updating the nested `address.city` property without mutating the existing state.
- Rendering the updated object in a live profile preview.
- Restoring the original object with the **Reset profile** button.

## Run the Project

From this directory:

```bash
npm install
npm run dev
```

Run the checks with:

```bash
npm run lint
npm run build
```
