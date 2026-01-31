# To-Do List (React)

A simple to-do list app built with **React**. Add tasks, mark them done, filter by status, and clear completed items. Your tasks are saved in the browser so they stay after you refresh the page.

---

## What This Project Does

- **Add tasks** — Type in the input and click "Add".
- **Mark complete** — Click the checkbox next to a task to mark it done (or undo).
- **Delete a task** — Click the × button on a task.
- **Filter** — Switch between **All**, **Active**, and **Completed** to see different tasks.
- **Clear completed** — Remove all completed tasks in one click.
- **Persist data** — Tasks are stored in your browser’s **localStorage**, so they survive page refreshes.

---

## Tech Stack (Beginner-Friendly)

| Technology | What it does |
|------------|----------------|
| **React** | A JavaScript library for building the user interface with reusable components. |
| **Vite** | A fast tool that runs the app in development and bundles it for production. |
| **JSX** | Lets you write HTML-like code inside JavaScript (e.g. `<div>Hello</div>` in a `.jsx` file). |
| **CSS** | Styles are in separate `.css` files next to each component. |

No database or backend — everything runs in the browser.

---

## Prerequisites

You need **Node.js** (which includes **npm**) on your computer.

- Download the **LTS** version from [nodejs.org](https://nodejs.org).
- Run the installer and keep the default options (including “Add to PATH”).
- Restart your terminal (or Cursor) after installing.

Check that it works:

```bash
node -v
npm -v
```

You should see version numbers. If you get “not recognized”, Node is not on your PATH — see the [Node.js docs](https://nodejs.org/) or search “add Node.js to PATH Windows”.

---

## How to Run the Project

### 1. Open the project folder

```bash
cd C:\workspace\demo-project
```

(Or open this folder in Cursor and use the integrated terminal.)

### 2. Install dependencies

This installs React, Vite, and the other packages listed in `package.json`:

```bash
npm install
```

(You can also use `npm i`.)

### 3. Start the development server

```bash
npm run dev
```

Vite will print a URL (e.g. `http://localhost:5173`). Open it in your browser to use the to-do app.  
When you change the code, the page will update automatically (hot reload).

### 4. Stop the server

Press **Ctrl + C** in the terminal.

---

## Project Structure (For Beginners)

```
demo-project/
├── index.html          # The single HTML file; the app is injected into <div id="root">
├── package.json        # Project name, scripts, and dependencies (React, Vite, etc.)
├── vite.config.js      # Vite configuration (e.g. how to handle React)
├── public/             # Static assets (e.g. favicon)
└── src/
    ├── main.jsx        # Entry point: renders the React app into the page
    ├── index.css       # Global styles (colors, fonts, reset)
    ├── App.jsx         # Main app: state (todos, filter), logic (add/toggle/delete), localStorage
    ├── App.css         # Styles for the app layout and empty state
    └── components/      # Reusable UI pieces
        ├── TodoForm.jsx    # Input + "Add" button to create a task
        ├── TodoForm.css
        ├── TodoList.jsx    # Renders the list of tasks
        ├── TodoList.css
        ├── TodoItem.jsx    # One task row: checkbox, text, delete button
        ├── TodoItem.css
        ├── TodoFilters.jsx # Tabs (All / Active / Completed) + "Clear completed"
        └── TodoFilters.css
```

- **`main.jsx`** runs first and mounts `<App />` into the page.
- **`App.jsx`** holds the **state** (the list of todos and the current filter) and the **logic** (add, toggle, delete, clear completed). It also reads/writes **localStorage** so tasks persist.
- **Components** receive data and callbacks via **props** (e.g. `todos`, `onToggle`, `onDelete`). They don’t own the data; the parent (`App`) does.

---

## How the App Works (Concepts)

### State

The list of tasks lives in React **state** in `App.jsx`:

```js
const [todos, setTodos] = useState(loadTodos);
const [filter, setFilter] = useState('all');
```

- **`todos`** — array of objects: `{ id, text, completed, createdAt }`.
- **`filter`** — `'all'`, `'active'`, or `'completed'`.
- Changing state with `setTodos` or `setFilter` causes React to re-render and update the UI.

### LocalStorage

- On load, `loadTodos()` reads from `localStorage` and returns the saved array (or `[]`).
- Whenever `todos` changes, `saveTodos(todos)` writes the array back to `localStorage`.
- So the app “remembers” your tasks even after you close the tab.

### Data flow

1. User types and clicks "Add" → `TodoForm` calls `onSubmit(value)` → `App`’s `addTodo` adds a new todo and updates state.
2. User clicks a checkbox → `TodoItem` calls `onToggle(id)` → `App`’s `toggleTodo` flips `completed` for that todo.
3. User clicks × → `TodoItem` calls `onDelete(id)` → `App`’s `deleteTodo` removes that todo from the array.
4. Filter and “Clear completed” work the same way: user action → handler in `App` → state update → re-render.

This pattern (state in one place, handlers passed down as props) is common in React and is a good next step to learn **React hooks** and **lifting state up**.

---

## Available Scripts

| Command | What it does |
|--------|----------------|
| `npm run dev` | Starts the development server with hot reload. |
| `npm run build` | Builds the app for production (output in `dist/`). |
| `npm run preview` | Serves the production build locally (run after `npm run build`). |

---

## Build for Production

When you’re ready to deploy:

```bash
npm run build
```

The built files will be in the `dist/` folder. You can upload that folder to any static hosting (e.g. Netlify, Vercel, GitHub Pages).

---

## Learning Takeaways

- **Components** — Break the UI into small pieces (form, list, item, filters).
- **State** — Keep the “source of truth” (the todo list) in one place and pass data down via props.
- **Events** — Use callbacks (e.g. `onToggle`, `onDelete`) so child components can ask the parent to change state.
- **Persistence** — Use `localStorage` to save and load data in the browser.

Have fun tweaking the app — try adding due dates, categories, or different themes.
