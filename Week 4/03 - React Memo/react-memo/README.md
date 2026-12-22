# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## `React.memo`

`memo` is a React API that can skip rendering a component when its props have
not changed. By default, React compares each prop with its previous value
using `Object.is`. If the props are unchanged, React can reuse the previous
rendered result instead of calling the component again.

Wrap a component with `memo` when it often receives the same props and
rendering it is meaningfully expensive:

```jsx
import { memo } from 'react'

const UserCard = memo(function UserCard({ name }) {
  return <h2>{name}</h2>
})
```

`memo` is a performance optimization, not a guarantee: a component can still
render when its own state or consumed context changes. New object, array, or
function props are considered changed when their references differ, even if
their contents are the same. Use `useMemo` or `useCallback` only when needed
to keep those prop references stable, and measure performance before adding
memoization.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
