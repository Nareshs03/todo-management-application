const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'todos.json');

const getTodos = async () => {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist, return empty array
        if (error.code === 'ENOENT') {
            await saveTodos([]);
            return [];
        }
        throw error;
    }
};

const saveTodos = async (todos) => {
    await fs.writeFile(filePath, JSON.stringify(todos, null, 2), 'utf8');
};

module.exports = { getTodos, saveTodos };
