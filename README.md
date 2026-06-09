# Redux Module for Task Manager

This repository contains only the Redux implementation required for the task manager assignment.

## Included files

- `store.js` — configures the Redux store with `configureStore`
- `tasksSlice.js` — defines the tasks slice, initial state, reducers, and actions
- `tasksSelectors.js` — exports selectors for all, active, and completed tasks

## Purpose

This module provides a Redux-based state management layer for a React task manager app.
It is intentionally minimal and includes only the Redux store, slice, and selectors.

## How the architecture changed after Redux

- Task state is moved out of component-local `useState`.
- The global store is configured in `store.js` with `configureStore`.
- The app root should be wrapped with `Provider` so components can access the store.
- Components read task data with `useSelector` and modify it with `dispatch`.
- UI-only state such as search or selected category stays in local component state.

## Reducers and selectors created

### Reducers in `tasksSlice.js`

- `addTask` — добавление новой задачи
- `toggleTaskStatus` — переключение статуса "выполнено / не выполнено"
- `deleteTask` — удаление задачи
- `clearCompletedTasks` — очистка всех выполненных задач

### Selectors in `tasksSelectors.js`

- `selectAllTasks` — получить все задачи
- `selectActiveTasks` — получить только активные (невыполненные) задачи
- `selectCompletedTasks` — получить только выполненные задачи

## Usage

Import the store into the application root and wrap the app with `Provider`.
Use `useSelector` and `useDispatch` in components to access tasks and dispatch actions.
