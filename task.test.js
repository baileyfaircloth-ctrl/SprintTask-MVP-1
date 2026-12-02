
import { describe, it, expect, beforeEach } from 'vitest';
import { createTask, validateTitle } from './task.js';
import { TaskService } from './taskService.js';

// Simulates browser storage during automated testing.
class FakeStorage {
    constructor() {
        this.data = new Map();
    }

    getItem(key) {
        return this.data.get(key) ?? null;
    }

    setItem(key, value) {
        this.data.set(key, value);
    }
}

let service;

beforeEach(() => {
    service = new TaskService(new FakeStorage());
});

// UNIT TESTS
describe('Task Model', () => {
    it('trims valid titles', () => {
        expect(validateTitle(' Study ')).toBe('Study');
    });

    it('rejects empty titles', () => {
        expect(() => validateTitle('')).toThrow();
    });

    it('rejects whitespace titles', () => {
        expect(() => validateTitle('   ')).toThrow();
    });

    it('rejects long titles', () => {
        expect(() => validateTitle('x'.repeat(101))).toThrow();
    });

    it('accepts 100 character titles', () => {
        expect(validateTitle('x'.repeat(100))).toHaveLength(100);
    });

    it('rejects non-string titles', () => {
        expect(() => validateTitle(null)).toThrow();
    });

    it('creates incomplete tasks', () => {
        expect(createTask('Study', 'id1')).toMatchObject({
            id: 'id1',
            title: 'Study',
            completed: false
        });
    });
});

// SERVICE TESTS
describe('Task Service', () => {
    it('adds tasks', () => {
        service.add('Study');
        expect(service.list()[0].title).toBe('Study');
    });

    it('edits tasks', () => {
        const task = service.add('Old');
        service.update(task.id, 'New');
        expect(service.list()[0].title).toBe('New');
    });

    it('completes tasks', () => {
        const task = service.add('Study');
        service.toggle(task.id);
        expect(service.list()[0].completed).toBe(true);
    });

    it('reopens completed tasks', () => {
        const task = service.add('Study');
        service.toggle(task.id);
        service.toggle(task.id);
        expect(service.list()[0].completed).toBe(false);
    });

    it('deletes tasks', () => {
        const task = service.add('Study');
        service.remove(task.id);
        expect(service.list()).toHaveLength(0);
    });

    it('starts with an empty task list', () => {
        expect(service.list()).toHaveLength(0);
    });
});

// INTEGRATION TESTS
describe('Feature Integration', () => {
    it('adds, edits, completes and deletes a task', () => {
        const task = service.add('Homework');

        service.update(task.id, 'Finish homework');
        service.toggle(task.id);

        expect(service.list()[0]).toMatchObject({
            title: 'Finish homework',
            completed: true
        });

        service.remove(task.id);
        expect(service.list()).toHaveLength(0);
    });

    it('preserves tasks across service instances', () => {
        const storage = new FakeStorage();
        const first = new TaskService(storage);

        first.add('Saved task');

        const second = new TaskService(storage);
        expect(second.list()[0].title).toBe('Saved task');
    });

    it('maintains independent task completion states', () => {
        const first = service.add('Task one');
        const second = service.add('Task two');

        service.toggle(first.id);

        const tasks = service.list();

        expect(tasks.find(t => t.id === first.id).completed)
            .toBe(true);

        expect(tasks.find(t => t.id === second.id).completed)
            .toBe(false);
    });
});

// ERROR HANDLING TESTS
describe('Error Handling', () => {
    it('rejects invalid task IDs', () => {
        expect(() => service.toggle('missing')).toThrow();
    });

    it('rejects editing missing tasks', () => {
        expect(() => service.update('missing', 'New')).toThrow();
    });

    it('rejects deleting missing tasks', () => {
        expect(() => service.remove('missing')).toThrow();
    });

    it('rejects invalid task creation', () => {
        expect(() => service.add('')).toThrow();
    });

    it('rejects corrupt saved data', () => {
        service.storage.setItem(service.key, 'broken');
        expect(() => service.list()).toThrow();
    });

    it('handles storage write failures', () => {
        service.storage.setItem = () => {
            throw new Error('Storage unavailable');
        };

        expect(() => service.add('Study')).toThrow();
    });
});
