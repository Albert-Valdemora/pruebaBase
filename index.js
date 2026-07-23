  const STORAGE_KEY = 'todo_app_sqlite_db';

  let db;
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');
  const emptyState = document.getElementById('empty-state');
  const errorBanner = document.getElementById('error-banner');

  function showError(message) {
    errorBanner.textContent = message;
    errorBanner.classList.remove('hidden');
  }

  function clearError() {
    errorBanner.textContent = '';
    errorBanner.classList.add('hidden');
  }

  function saveDatabase() {
    const data = db.export();
    const base64 = btoa(String.fromCharCode(...data));
    localStorage.setItem(STORAGE_KEY, base64);
  }

  function loadDatabaseFromStorage(SQL) {
    const base64 = localStorage.getItem(STORAGE_KEY);
    if (!base64) return null;
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new SQL.Database(bytes);
  }

  function createSchema() {
    db.run(`
      CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0
      );
    `);
  }

  function getTodos() {
    const result = db.exec('SELECT id, title, completed FROM todos ORDER BY id DESC');
    if (result.length === 0) return [];
    const [{ columns, values }] = result;
    return values.map(row => {
      const obj = {};
      columns.forEach((col, i) => { obj[col] = row[i]; });
      return obj;
    });
  }

  function addTodo(title) {
    db.run('INSERT INTO todos (title, completed) VALUES (?, ?)', [title, 0]);
  }

  function toggleTodo(id, completed) {
    db.run('UPDATE todos SET completed = ? WHERE id = ?', [completed ? 1 : 0, id]);
  }

  function deleteTodo(id) {
    db.run('DELETE FROM todos WHERE id = ?', [id]);
  }

  function renderTodos() {
    const todos = getTodos();
    list.innerHTML = '';
    emptyState.classList.toggle('hidden', todos.length > 0);

    todos.forEach(todo => {
      const li = document.createElement('li');
      li.className = 'flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2';

      const left = document.createElement('div');
      left.className = 'flex items-center gap-2';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = !!todo.completed;
      checkbox.className = 'w-4 h-4 accent-blue-600';
      checkbox.addEventListener('change', () => {
        try {
          toggleTodo(todo.id, checkbox.checked);
          saveDatabase();
          renderTodos();
        } catch (err) {
          showError('Error al actualizar la tarea: ' + err.message);
        }
      });

      const span = document.createElement('span');
      span.textContent = todo.title;
      span.className = todo.completed ? 'line-through text-slate-400' : 'text-slate-700';

      left.appendChild(checkbox);
      left.appendChild(span);

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Eliminar';
      deleteBtn.className = 'text-red-500 hover:text-red-700 text-sm';
      deleteBtn.addEventListener('click', () => {
        try {
          deleteTodo(todo.id);
          saveDatabase();
          renderTodos();
        } catch (err) {
          showError('Error al eliminar la tarea: ' + err.message);
        }
      });

      li.appendChild(left);
      li.appendChild(deleteBtn);
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearError();
    const text = input.value.trim();
    if (!text) return;

    try {
      addTodo(text);
      saveDatabase();
      input.value = '';
      renderTodos();
    } catch (err) {
      showError('Error al guardar la tarea en la base de datos: ' + err.message);
      console.error(err);
    }
  });

  initSqlJs({ locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}` })
    .then(SQL => {
      try {
        db = loadDatabaseFromStorage(SQL) || new SQL.Database();
      } catch (err) {
        db = new SQL.Database();
      }
      createSchema();
      renderTodos();
    })
    .catch(err => {
      showError('No se pudo inicializar la base de datos: ' + err.message);
    });