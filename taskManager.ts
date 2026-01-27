const STORAGE_KEY = 'my_tasks';


export function getTasks(): string[] {

    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
}


export function saveTasks(tasks : string[]) :void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function createTaskElement(text : string, onDelete : (text: string) =>void) : HTMLElement {
    const li = document.createElement('li');
    
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">Supprimer</button>
    `;
    
    const boutonSuprimer = li.querySelector('.delete-btn') as HTMLButtonElement

    boutonSuprimer.addEventListener('click', () => {
        li.remove();
        onDelete(text);
    });
    
    return li;
}


