
import { renderTasks } from './taskView.js';

// MVC Controller: connects the service and user interface.
export function startTaskController(service) {
    const form = document.querySelector('#task-form');
    const input = document.querySelector('#task-title');
    const list = document.querySelector('#task-list');
    const message = document.querySelector('#message');
    const count = document.querySelector('#count');
    const filter = document.querySelector('#task-filter');

    function showError(error) {
        message.textContent = error.message;
        message.setAttribute('role', 'alert');
    }

    function run(action) {
        try {
            action();
            message.textContent = '';
            refresh();
        } catch (error) {
            showError(error);
        }
    }

    function refresh() {
        const tasks = service.list();
        let filteredTasks = tasks;

        // Filter tasks based on the selected status.
        if (filter.value === 'active') {
            filteredTasks = tasks.filter(t => !t.completed);
        } else if (filter.value === 'completed') {
            filteredTasks = tasks.filter(t => t.completed);
        }

        const completed = tasks.filter(t => t.completed).length;
        count.textContent = `${completed} of ${tasks.length} completed`;

        renderTasks(list, filteredTasks, {
            toggle: id => run(() => service.toggle(id)),

            remove: id => {
                if (window.confirm('Delete this task?')) {
                    run(() => service.remove(id));
                }
            },

            edit: task => {
                const title = window.prompt(
                    'Edit task title:', task.title
                );

                if (title !== null) {
                    run(() => service.update(task.id, title));
                }
            }
        });
    }

    form.addEventListener('submit', event => {
        event.preventDefault();

        run(() => {
            service.add(input.value);
            input.value = '';
        });
    });

    filter.addEventListener('change', () => {
        run(() => {});
    });

    try {
        refresh();
    } catch (error) {
        showError(error);
    }
}
