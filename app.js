const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const form = document.querySelector('.input-group');

// Create UI elements for enhancements
const controlBar = document.createElement('div');
controlBar.style.width = '100%';
controlBar.style.display = 'flex';
controlBar.style.justifyContent = 'space-between';
controlBar.style.alignItems = 'center';
controlBar.style.margin = '10px 0 16px 0';

const countSpan = document.createElement('span');
countSpan.style.color = '#d3c1e5';
countSpan.style.fontWeight = '600';
countSpan.style.fontSize = '1em';

const clearBtn = document.createElement('button');
clearBtn.textContent = 'Clear All';
clearBtn.className = 'remove-btn';
clearBtn.style.fontWeight = '600';
clearBtn.style.padding = '6px 14px';
clearBtn.style.borderRadius = '8px';
clearBtn.style.background = 'linear-gradient(90deg,#bc2a4d,#47397b)';
clearBtn.style.marginLeft = '10px';

// Insert control bar above the todo list
const container = document.querySelector('.container');
container.insertBefore(controlBar, list);
controlBar.append(countSpan, clearBtn);

function updateCount() {
    const total = list.querySelectorAll('.todo-item').length;
    countSpan.textContent = total === 0
        ? "No tasks left 🎉"
        : `${total} task${total === 1 ? '' : 's'} left`;
}
updateCount();

function createTodoItem(text) {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.ariaLabel = "Mark task as completed";

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = text;

    const remove = document.createElement('button');
    remove.className = 'remove-btn';
    remove.innerHTML = '&times;';
    remove.ariaLabel = "Remove this task";

    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed', checkbox.checked);
    });

    remove.addEventListener('click', () => {
        li.style.opacity = '0';
        setTimeout(() => {
            list.removeChild(li);
            updateCount();
            showEmptyStateIfNeeded();
        }, 250);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(remove);

    // Animate in
    li.style.opacity = '0';
    setTimeout(() => { li.style.opacity = '1'; }, 20);

    return li;
}

// Show friendly message if empty
function showEmptyStateIfNeeded() {
    if (list.children.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
    }
    updateCount();
}
const emptyMsg = document.createElement('div');
emptyMsg.textContent = "Your to-do list is clear. Enjoy your day!";
emptyMsg.style.color = "#d3c1e5";
emptyMsg.style.textAlign = "center";
emptyMsg.style.opacity = "0.8";
emptyMsg.style.fontStyle = "italic";
emptyMsg.style.marginTop = "24px";
container.appendChild(emptyMsg);
showEmptyStateIfNeeded();

// Prevent default form submit & add todo
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const text = input.value.trim();
    if (text.length > 0) {
        const item = createTodoItem(text);
        list.appendChild(item);
        input.value = '';
        input.focus();
        updateCount();
        showEmptyStateIfNeeded();
    }
});

// Keyboard "Enter" adds todo as well
input.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// Clear all button
clearBtn.addEventListener('click', () => {
    list.innerHTML = '';
    updateCount();
    showEmptyStateIfNeeded();
});

// Focus input on load for productivity
window.onload = () => {
    input.focus();
    showEmptyStateIfNeeded();
};
