const STORAGE_KEY = 'my_tasks';
export function getTasks() {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
}
export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
export function createTaskElement(text, onDelete) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">Supprimer</button>
    `;
    const boutonSuprimer = li.querySelector('.delete-btn');
    boutonSuprimer.addEventListener('click', () => {
        li.remove();
        onDelete(text);
    });
    return li;
}
//# sourceMappingURL=taskManager.js.map