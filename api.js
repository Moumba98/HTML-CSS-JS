export async function fetchSuggestions() {

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        if (!response.ok) throw new Error('je suis le conflit');
        const data = await response.json();
        return data.map(todo => todo.title);
    } catch (error) {
        throw error;
    }
}
