export async function fetchSuggestions() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        if (!response.ok)
            throw new Error('ereure tout simplement pour gerer des conflis ');
        const data = await response.json();
        return data.map((todo) => todo.title);
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=api.js.map