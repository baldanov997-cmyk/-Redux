import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'task-manager-tasks';

function loadTasksFromStorage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

const tasksSlice = createSlice({
    name: 'tasks',
    initialState: {
        items: loadTasksFromStorage(),
    },
    reducers: {
        addTask: (state, action) => {
            const { text, category } = action.payload;
            state.items.unshift({
                id: crypto.randomUUID(),
                text,
                category,
                completed: false,
                createdAt: new Date().toISOString(),
            });
        },
        toggleTaskStatus: (state, action) => {
            const task = state.items.find((item) => item.id === action.payload);
            if (task) {
                task.completed = !task.completed;
            }
        },
        deleteTask: (state, action) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
        },
        clearCompletedTasks: (state) => {
            state.items = state.items.filter((item) => !item.completed);
        },
    },
});

export const { addTask, toggleTaskStatus, deleteTask, clearCompletedTasks } =
    tasksSlice.actions;

export default tasksSlice.reducer;

export { STORAGE_KEY };
