# Installing Tailwind CSS in React

This project uses React with Vite and Tailwind CSS v4. Tailwind provides utility classes that you apply directly to elements to style layout, spacing, colors, typography, and responsive states.

## Installation with Vite

For a new React project, create a Vite app and install its dependencies:

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
```

Install Tailwind CSS and its Vite plugin:

```bash
npm install tailwindcss @tailwindcss/vite
```

## Configure the Vite Plugin

Add the Tailwind Vite plugin alongside the React plugin in `vite.config.js`:

```js
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

The Vite plugin detects Tailwind classes in your source files and generates the corresponding CSS during development and builds.

## Import Tailwind CSS

Add the Tailwind import to your main stylesheet, such as `src/index.css`:

```css
@import "tailwindcss";
```

Make sure the stylesheet is imported by your React entry point. This project imports it from `src/main.jsx`:

```jsx
import './index.css';
```

## Use Utility Classes in JSX

Add Tailwind utility class names using React's `className` attribute:

```jsx
function Welcome() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-3xl font-bold text-blue-700">
        Welcome to React
      </h1>
      <p className="mt-4 text-gray-700">
        Tailwind utilities style this content.
      </p>
    </main>
  );
}
```

Utilities can be combined to compose a design. Responsive variants apply styles at specific viewport widths:

```jsx
<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
  {/* Content */}
</div>
```

## Run and Build

Start the Vite development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Tailwind CSS v4 Note

This project uses the Tailwind CSS v4 Vite plugin and CSS import. The older v3 setup using `tailwind.config.js`, `postcss.config.js`, and `@tailwind base/components/utilities` is a different installation flow and is not required for this basic v4 setup.

See the [Tailwind CSS installation guide for Vite](https://tailwindcss.com/docs/installation/using-vite) for more details.
