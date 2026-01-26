// State management
let todos = [];
let userName = '';
let editingId = null;

// DOM elements
const nameSection = document.getElementById('nameSection');
const todoSection = document.getElementById('todoSection');
const userNameInput = document.getElementById('userName');
const nameSubmitBtn = document.getElementById('nameSubmitBtn');
const userGreeting = document.getElementById('userGreeting');
const newTodoInput = document.getElementById('newTodo');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');
const emptyMessage = document.getElementById('emptyMessage');
const taskCounter = document.getElementById('taskCounter');

// Initialize app
function init() {
    // Event listeners
    nameSubmitBtn.addEventListener('click', handleNameSubmit);
    userNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleNameSubmit();
    });

    addTodoBtn.addEventListener('click', handleAddTodo);
    newTodoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAddTodo();
    });

    userNameInput.focus();
}

// Handle name submission
function handleNameSubmit() {
    const name = userNameInput.value.trim();
    if (name) {
        userName = name;
        userGreeting.textContent = `${userName}'s To-Do List`;
        nameSection.style.display = 'none';
        todoSection.style.display = 'block';
        newTodoInput.focus();
    }
}

// Handle adding new todo
function handleAddTodo() {
    const text = newTodoInput.value.trim();
    if (text) {
        const newTodo = {
            id: Date.now(),
            text: text,
            completed: false
        };
        todos.push(newTodo);
        newTodoInput.value = '';
        renderTodos();
        newTodoInput.focus();
    }
}

// Handle deleting a todo
function handleDelete(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

// Handle editing a todo
function handleEdit(id, currentText) {
    editingId = id;
    renderTodos();
    
    // Focus the edit input
    const editInput = document.querySelector(`[data-edit-id="${id}"]`);
    if (editInput) {
        editInput.focus();
        editInput.select();
    }
}

// Handle saving edited todo
function handleSaveEdit(id) {
    const editInput = document.querySelector(`[data-edit-id="${id}"]`);
    const newText = editInput.value.trim();
    
    if (newText) {
        todos = todos.map(todo =>
            todo.id === id ? { ...todo, text: newText } : todo
        );
        editingId = null;
        renderTodos();
    }
}

// Handle canceling edit
function handleCancelEdit() {
    editingId = null;
    renderTodos();
}

// Handle toggling todo completion
function handleToggleComplete(id) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    renderTodos();
}

// Render all todos
function renderTodos() {
    if (todos.length === 0) {
        emptyMessage.style.display = 'block';
        todoList.innerHTML = '';
        taskCounter.style.display = 'none';
        return;
    }

    emptyMessage.style.display = 'none';
    taskCounter.style.display = 'block';

    todoList.innerHTML = todos.map(todo => {
        if (editingId === todo.id) {
            return `
                <li class="todo-item">
                    <input 
                        type="checkbox" 
                        ${todo.completed ? 'checked' : ''}
                        onchange="handleToggleComplete(${todo.id})"
                    >
                    <input 
                        type="text" 
                        value="${escapeHtml(todo.text)}" 
                        data-edit-id="${todo.id}"
                        onkeypress="if(event.key === 'Enter') handleSaveEdit(${todo.id})"
                    >
                    <div class="todo-actions">
                        <button class="btn-icon save" onclick="handleSaveEdit(${todo.id})" title="Save">
                            ${checkIcon}
                        </button>
                        <button class="btn-icon cancel" onclick="handleCancelEdit()" title="Cancel">
                            ${xIcon}
                        </button>
                    </div>
                </li>
            `;
        }

        return `
            <li class="todo-item">
                <input 
                    type="checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    onchange="handleToggleComplete(${todo.id})"
                >
                <span class="todo-text ${todo.completed ? 'completed' : ''}">${escapeHtml(todo.text)}</span>
                <div class="todo-actions">
                    <button class="btn-icon" onclick="handleEdit(${todo.id}, '${escapeHtml(todo.text)}')" title="Edit">
                        ${editIcon}
                    </button>
                    <button class="btn-icon" onclick="handleDelete(${todo.id})" title="Delete">
                        ${trashIcon}
                    </button>
                </div>
            </li>
        `;
    }).join('');

    // Update task counter
    const completedCount = todos.filter(t => t.completed).length;
    taskCounter.textContent = `${completedCount} of ${todos.length} tasks completed`;
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// SVG Icons
const editIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
`;

const trashIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
`;

const checkIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
`;

const xIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
`;

// Start the app
init();