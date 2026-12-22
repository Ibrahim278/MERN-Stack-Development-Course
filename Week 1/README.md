# Week 1 — Web Foundations, HTML, CSS, and Tailwind CSS

Week 1 introduces the building blocks of a web page. It moves from a small
Node.js program to HTML document structure and forms, then covers CSS layout,
responsive design, and Tailwind CSS before bringing the ideas together in a
portfolio-style mini project.

## Learning goals

- Understand the roles of HTML, CSS, JavaScript, and Node.js in a web project.
- Structure content with HTML elements, including semantic elements and forms.
- Style pages with CSS selectors, the box model, layout, Grid, and variables.
- Adapt layouts to different viewport widths.
- Use Tailwind utility classes to style layouts and responsive components.
- Recognize repeated UI patterns that can be reused consistently.

## Lessons

### 1. Node basics

`01-node-basics/app.js` is the first server-side JavaScript example. It assigns
a string to a variable and prints it with `console.log`. Run it with Node.js to
see JavaScript execute outside a browser.

### 2. HTML document structure

`02 - HTML Document Structure` introduces the document skeleton: doctype,
`html`, `head`, and `body`. The example includes a page title, character
encoding, viewport metadata, a description, and a heading. The browser uses
metadata in the head to interpret the document; visible page content belongs
in the body.

### 3. Non-semantic HTML elements

`03 - Non Semantic Tags` uses general-purpose elements such as `div` to group
content. A `div` is useful when there is no more meaningful element for a
group, but by itself it does not explain the purpose of that content.

### 4. Semantic HTML elements

`04 - Semanic Tags` demonstrates elements such as `header`, `nav`, `main`,
`section`, `article`, `aside`, and `footer`. Choose elements by the meaning and
role of their content. Clear semantics improve document structure, accessibility,
and maintainability; use generic containers only when appropriate.

### 5. HTML forms

`05 - HTML Forms` demonstrates a form with text, number, email, password, date,
and textarea fields. It introduces labels, input names, placeholders, required
fields, numeric limits, and a submit control. Labels should be connected to
their inputs, and native input types and validation attributes help browsers
provide an appropriate user experience.

### 6. CSS fundamentals

`06 - CSS Fundamentals` introduces CSS rules and selectors, color and font
properties, dimensions, and common CSS units such as `px`, `%`, `rem`, and
`vh`. It also contrasts inline, internal, and external stylesheets and
introduces the box model: content, padding, border, and margin.

### 7. CSS layout

`07 - CSS Layout` explores display behavior and positioning, including block,
inline, and inline-block elements, and demonstrates Flexbox for aligning a
navigation bar. Layout tools describe how elements are sized and placed;
choose Flexbox for arranging items along one dimension and Grid for a
two-dimensional layout.

### 8. Responsive design basics

`08 - Responsive Design Basics` introduces viewport-aware layouts and media
queries. Its HTML and stylesheet include examples of responsive images and
breakpoint-based layout rules. A responsive page should remain readable and
usable on narrow screens as well as wider desktop screens.

### 9. CSS Grid

`09 - CSS Grids` demonstrates a grid container with three columns, gaps, and
items that span columns. Grid is useful for arranging page regions such as a
header, sidebar, content area, and footer.

### 10. CSS variables

`10 - CSS Variables` introduces custom properties declared on `:root` and
referenced with `var()`. Variables can centralize design values such as colors,
spacing, font sizes, and corner radii so that a theme can be adjusted
consistently.

### 11. Tailwind CSS introduction

`11 - Tailwind CSS Introduction` applies utility classes directly in HTML for
colors, text, spacing, and alignment. The example loads Tailwind from its
browser CDN, so an internet connection is needed to load the framework.

### 12. Layout with Tailwind

`12 - Layout with Tailwind` uses Tailwind's Flexbox and Grid utilities to
compose page regions. Utility classes let you control layout and spacing
without writing a separate CSS rule for every element.

### 13. Responsive design in Tailwind

`13 - Responsive Design in Tailwind` introduces breakpoint-prefixed utilities
such as `md:` and `lg:`. The prefix applies a utility at and above its
breakpoint, allowing a page's layout or typography to adapt to larger screens.

### 14. Reusable components

`14 - Reusable Components` demonstrates consistent styling across several
button variations. Reuse repeated design patterns rather than re-creating
slightly different versions of the same UI. At this stage the examples are
static HTML; later React lessons turn UI pieces into reusable components with
props.

### 15. Mini project: Tailwind CSS portfolio

`15 - Mini Project in Tailwind CSS` combines the week's HTML and styling
concepts in a portfolio-style page. It includes a navigation bar, hero section,
service cards arranged in a responsive grid, and a footer, with Tailwind
utilities for layout, spacing, typography, colors, and hover states.

## How the pieces fit together

- **HTML** describes the page's content and structure.
- **CSS** controls its presentation and responsive layout.
- **Tailwind CSS** provides utility classes to express many styling choices
  directly in markup.
- **JavaScript** adds behavior; Node.js can run JavaScript independently of the
  browser.

The static HTML examples do not require a build step. The Tailwind lessons use
the CDN in the page, so load them with an internet connection.

## Run and view the examples

### Run the Node.js exercise

Install [Node.js](https://nodejs.org/) if it is not already available, then
from the repository root run:

```bash
node "Week 1/01-node-basics/app.js"
```

### View the HTML and CSS lessons

Open the lesson's `index.html` in a browser. For example, open
`Week 1/15 - Mini Project in Tailwind CSS/index.html` to view the portfolio
project. Keep each lesson's files together so relative stylesheets and images
can load correctly.

## Suggested practice

1. Replace the generic containers in the non-semantic example with meaningful
   semantic elements where they fit.
2. Add labels and suitable validation to a new HTML form.
3. Build the same two-column layout once with Flexbox and once with Grid.
4. Add a CSS variable for a brand color and reuse it across a page.
5. Resize the portfolio page and adjust its layout for a narrow screen.
