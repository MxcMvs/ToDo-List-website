    const apiUrl = 'http://localhost:3000/tasks';
    
    document.addEventListener('DOMContentLoaded', () => {
      fetchTasks();
    });

    document.getElementById('task-form').addEventListener('submit', async (e) => {
      e.preventDefault();

      const title = document.getElementById('title').value.trim();
      const description = document.getElementById('description').value.trim();

      if (!title || !description) {
        alert('Please enter both a title and description.');
        return;
      }

      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ title, description })
        });

        if (response.ok) {
          document.getElementById('task-form').reset();
          fetchTasks();
        } else {
          alert('Failed to add task.');
        }
      } catch (error) {
        alert('Error: ' + error.message);
      }
    });

    async function fetchTasks() {
      try {
        const response = await fetch(apiUrl);
        const tasks = await response.json();

        const taskList = document.getElementById('task-list');
        taskList.innerHTML = '';

        tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.classList.add('task');


      setTimeout(() => {
        li.classList.add('animate');
      }, index * 500); 



          li.innerHTML = `
            <div class="task-info">
              <div class="task-title">${task.title}</div>
              <div class="task-desc">${task.description}</div>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
          `;

          taskList.appendChild(li);
        });
      } catch (error) {
        alert('Error loading tasks: ' + error.message);
      }
    }

    async function deleteTask(id) {
      if (!confirm('Are you sure you want to delete this task?')) return;

      try {
        const response = await fetch(`${apiUrl}/${id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          fetchTasks();
        } else {
          alert('Failed to delete task.');
        }
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  