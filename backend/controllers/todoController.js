const { getTodos, saveTodos } = require('../utils/fileStore');

// Utility to generate a unique ID
const generateId = (todos) => {
    if (todos.length === 0) return 1;
    const maxId = Math.max(...todos.map(t => t.id));
    return maxId + 1;
};

// GET /todos
const getAllTodos = async (req, res, next) => {
    try {
        let todos = await getTodos();
        const { search, priority, status, category, sort } = req.query;

        // Search by title, description, tags, category
        if (search) {
            const searchLower = search.toLowerCase();
            todos = todos.filter(todo => 
                todo.title.toLowerCase().includes(searchLower) ||
                todo.description.toLowerCase().includes(searchLower) ||
                (todo.category && todo.category.toLowerCase().includes(searchLower)) ||
                (todo.tags && todo.tags.some(tag => tag.toLowerCase().includes(searchLower)))
            );
        }

        // Filter by priority
        if (priority) {
            todos = todos.filter(todo => todo.priority.toLowerCase() === priority.toLowerCase());
        }

        // Filter by status
        if (status) {
            const isCompleted = status.toLowerCase() === 'completed';
            todos = todos.filter(todo => todo.completed === isCompleted);
        }

        // Filter by category
        if (category) {
            todos = todos.filter(todo => todo.category && todo.category.toLowerCase() === category.toLowerCase());
        }

        // Sorting
        if (sort) {
            switch (sort.toLowerCase()) {
                case 'newest':
                    todos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                    break;
                case 'oldest':
                    todos.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                    break;
                case 'priority':
                    const priorityOrder = { 'high': 1, 'medium': 2, 'low': 3 };
                    todos.sort((a, b) => priorityOrder[a.priority.toLowerCase()] - priorityOrder[b.priority.toLowerCase()]);
                    break;
                case 'duedate':
                    todos.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
                    break;
                case 'alphabetical':
                    todos.sort((a, b) => a.title.localeCompare(b.title));
                    break;
                default:
                    break;
            }
        } else {
            // Default sort: Newest first
            todos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }

        res.json(todos);
    } catch (error) {
        next(error);
    }
};

// GET /todos/:id
const getTodoById = async (req, res, next) => {
    try {
        const todos = await getTodos();
        const todo = todos.find(t => t.id === parseInt(req.params.id));
        
        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }
        
        res.json(todo);
    } catch (error) {
        next(error);
    }
};

// POST /todos
const createTodo = async (req, res, next) => {
    try {
        const { title, description, completed, priority, category, tags, notes, dueDate } = req.body;
        
        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const todos = await getTodos();
        const newTodo = {
            id: generateId(todos),
            title,
            description: description || '',
            completed: completed || false,
            priority: priority || 'Medium',
            category: category || 'General',
            tags: tags || [],
            notes: notes || '',
            dueDate: dueDate || null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        todos.push(newTodo);
        await saveTodos(todos);
        
        res.status(201).json(newTodo);
    } catch (error) {
        next(error);
    }
};

// PUT /todos/:id
const updateTodo = async (req, res, next) => {
    try {
        const todos = await getTodos();
        const index = todos.findIndex(t => t.id === parseInt(req.params.id));
        
        if (index === -1) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        const existingTodo = todos[index];
        const updatedFields = req.body;

        // Prevent updating id and createdAt
        delete updatedFields.id;
        delete updatedFields.createdAt;

        const updatedTodo = {
            ...existingTodo,
            ...updatedFields,
            updatedAt: new Date().toISOString()
        };

        todos[index] = updatedTodo;
        await saveTodos(todos);
        
        res.json(updatedTodo);
    } catch (error) {
        next(error);
    }
};

// DELETE /todos/:id
const deleteTodo = async (req, res, next) => {
    try {
        const todos = await getTodos();
        const index = todos.findIndex(t => t.id === parseInt(req.params.id));
        
        if (index === -1) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        todos.splice(index, 1);
        await saveTodos(todos);
        
        res.json({ message: 'Todo deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo
};
