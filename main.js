
import './style.css';
import { TaskService } from './taskService.js';
import { startTaskController } from './taskController.js';

document.querySelector('#app').innerHTML = `
    <main class="shell">
        <header>
            <div class="eyebrow">SPRINT 3 · FINAL PROJECT</div>
            <h1>SprintTask</h1>
            <p>Keep your day moving, one task at a time.</p>
        </header>

        <section class="panel">
            <h2>My tasks</h2>

            <form id="task-form">
                <label for="task-title">New task</label>
                <div class="entry">
                    <input id="task-title"
                        placeholder="Enter a task"
                        maxlength="100" required>
                    <button type="submit">Add Task</button>
                </div>
            </form>

            <p id="message" class="message" aria-live="polite"></p>

            <label for="task-filter">Filter tasks</label>
            <select id="task-filter">
                <option value="all">All Tasks</option>
                <option value="active">Active Tasks</option>
                <option value="completed">Completed Tasks</option>
            </select>

            <div class="summary">
                <strong>Task list</strong>
                <span id="count">0 of 0 completed</span>
            </div>

            <ul id="task-list"></ul>
        </section>

        <footer>
            Tasks are saved locally in your browser.
            No account needed.
        </footer>
    </main>
`;

startTaskController(new TaskService(window.localStorage));
