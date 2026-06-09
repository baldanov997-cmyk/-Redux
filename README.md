# Redux Module for Task Manager

This repository contains only the Redux implementation required for the task manager assignment.

## Included files

- `store.js` — configures the Redux store with `configureStore`
- `tasksSlice.js` — defines the tasks slice, initial state, reducers, and actions
- `tasksSelectors.js` — exports selectors for all, active, and completed tasks

## Purpose

This module provides a Redux-based state management layer for a React task manager app.
It is intentionally minimal and includes only the Redux store, slice, and selectors.

## Usage

Import the store into the application root and wrap the app with `Provider`.
Use `useSelector` and `useDispatch` in components to access tasks and dispatch actions.
