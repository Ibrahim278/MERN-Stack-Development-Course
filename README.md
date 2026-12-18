# MERN Stack Development Course

Notes, exercises and projects from **Full Stack Development with MERN**, a course from the [DigiSkills Training Program](https://digiskills.pk/CourseDetails.aspx?Id=FSD404).

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

---

## About the course

| | |
|---|---|
| **Course** | Full Stack Development with MERN (FSD404) |
| **Provider** | DigiSkills Training Program: Ministry of IT & Telecom, funded by Ignite, run by Virtual University of Pakistan |
| **Instructor** | Hafiz Muhammad Waleed, Co-founder & CTO, Spadasoft (Pvt.) Ltd. |
| **Duration** | 12 weeks (~24 hours of video) |
| **Batch start** | 3 August 2026 |

The course goes from web fundamentals to database-driven full-stack applications. It covers responsive interfaces, type-safe code, secure REST APIs, database management and deployment.

## Tech stack

- **Frontend:** HTML5, CSS3, Tailwind CSS, JavaScript (ES6+), TypeScript, React.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Tools:** Git, GitHub, VS Code

## Learning outcomes and progress

- [ ] How websites and web applications work
- [ ] Responsive interfaces with HTML5, CSS3 and Tailwind CSS
- [ ] JavaScript from basics to advanced, ES6+ and TypeScript
- [x] Version control with Git and GitHub
- [ ] React.js with TypeScript, Hooks, component architecture and state management
- [ ] RESTful, TypeScript-based APIs with Node.js and Express.js
- [ ] CRUD operations with MongoDB
- [ ] Authentication and authorization
- [ ] Connecting frontend and backend
- [ ] Forms, validation, file uploads and third-party APIs
- [ ] Deploying full-stack applications
- [ ] Complete MERN projects built from scratch

## Repository structure

```
MERN-Stack-Development-Course/
├── Week 1/
│   ├── 01-node-basics/
│   ├── 02 - HTML Document Structure/
│   ├── 03 - Non Semantic Tags/
│   ├── 04 - Semanic Tags/
│   ├── 05 - HTML Forms/
│   ├── 06 - CSS Fundamentals/
│   ├── 07 - CSS Layout/
│   ├── 08 - Responsive Design Basics/
│   ├── 09 - CSS Grids/
│   ├── 10 - CSS Variables/
│   ├── 11 - Tailwind CSS Introduction/
│   ├── 12 - Layout with Tailwind/
│   ├── 13 - Responsive Design in Tailwind/
│   ├── 14 - Reusable Components/
│   └── 15 - Mini Project in Tailwind CSS/
├── Week 2/
│   ├── 01 - JavaScript Introduction/
│   ├── 02 - Variables and Scope/
│   ├── 03 - Data Types/
│   ├── 04 - Operators & Conditionals/
│   ├── 05 - Loops & Iteration/
│   ├── 06 - Functions/
│   ├── 07 - Closures/
│   ├── 08 - ES6+ Features/
│   ├── 09 - DOM Manipulation/
│   ├── 10 - Arrays and Methods/
│   ├── 11 - Asynchronous JS/
│   ├── 12 - Fetch APIs/
│   ├── 13 - Local Storage/
│   ├── 14 - Mini Project (TODO App)/
│   ├── 15 - TypeScript Introduction/
│   ├── 16 - TypeScript Data Types/
│   ├── 17 - Functions & Annotations/
│   ├── 18 - Objects, Arrays and Interfaces/
│   └── 19 - Advanced Types in TypeScript/
├── Week 3/
│   ├── 01 - React Project Setup/
│   ├── 02 - React Project Structure/
│   ├── 03 - Installing Tailwind CSS in React/
│   ├── 04 - JSX Syntax/
│   ├── 05 - React Components/
│   ├── 06 - Props in React/
│   ├── 07 - State Basics/
│   ├── 08 - Events in React/
│   └── 09 - React Forms/
├── README.md
└── .gitignore
```

Lessons are grouped by week and numbered in the order they're studied. Week 1 covers web fundamentals, HTML, CSS and Tailwind; Week 2 covers JavaScript and TypeScript; Week 3 begins React and includes project setup, Tailwind in React, JSX, components, props, state, events and forms. Some lessons contain standalone project folders with their own dependencies and README documentation.

## Downloading the Course and Running the Code

### Download the course

Choose either option:

**Clone with Git:**

```bash
git clone https://github.com/Ibrahim278/MERN-Stack-Development-Course.git
cd MERN-Stack-Development-Course
```

**Download a ZIP:** On the [GitHub repository](https://github.com/Ibrahim278/MERN-Stack-Development-Course), select **Code** → **Download ZIP**, then extract the downloaded file.

### Run the lessons

The Node.js exercise requires [Node.js](https://nodejs.org/) (LTS). From the repository folder, run:

```bash
node "Week 1/01-node-basics/app.js"
```

The HTML and CSS lessons are static pages. Open a lesson's `index.html` file in a web browser to view it; no installation is needed for these lessons.

React lessons built with Vite are separate projects. Move into the project folder, install its dependencies, and start its development server. For example:

```bash
cd "Week 3/04 - JSX Syntax/jsx-syntax"
npm install
npm run dev
```

Use the lesson project's own `package.json` scripts to build or lint it when those scripts are available.

## Workflow

- `main` holds stable, reviewed code.
- All work happens on `dev` and reaches `main` through a reviewed Pull Request.

## Author

**Ibrahim Irfan** · AI Engineer
[Portfolio](https://www.ibrahimirfan.net) · [LinkedIn](https://linkedin.com/in/ibrahim-irfan-maghfoor) · [GitHub](https://github.com/Ibrahim278)
