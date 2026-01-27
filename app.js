import { fetchSuggestions } from './api.js';
import { getTasks, saveTasks, createTaskElement } from './taskManager.js';
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const errorDiv = document.getElementById('error-message');
let currentTasks = getTasks();
function renderTask(text) {
    const taskEl = createTaskElement(text, (deletedText) => {
        currentTasks = currentTasks.filter(t => t !== deletedText);
        saveTasks(currentTasks);
    });
    list.appendChild(taskEl);
}
// Initialisation
window.addEventListener('DOMContentLoaded', async () => {
    // Charger localStorage
    currentTasks.forEach(renderTask);
    // Charger Suggestions API
    try {
        const suggestions = await fetchSuggestions();
        suggestions.forEach((title) => {
            if (!currentTasks.includes(title)) {
                currentTasks.push(title);
                renderTask(title);
            }
        });
        saveTasks(currentTasks);
    }
    catch (err) {
        errorDiv.textContent = "erreur";
    }
});
// Ajouter une tâche
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text && !currentTasks.includes(text)) {
        currentTasks.push(text);
        renderTask(text);
        saveTasks(currentTasks);
        input.value = '';
    }
    else {
        alert('tache existe deja');
    }
});
//# sourceMappingURL=app.js.map