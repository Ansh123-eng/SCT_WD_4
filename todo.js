let tasks = [];
    let editIndex = null;
    let searchTerm = "";

    function showNotification(msg) {
      const notif = document.getElementById("notification");
      notif.textContent = msg;
      notif.classList.add("show");
      setTimeout(() => notif.classList.remove("show"), 2500);
    }

    function renderTasks() {
      const list = document.getElementById("taskList");
      const emptyMsg = document.getElementById("emptyMsg");
      list.innerHTML = "";
      let filtered = tasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase())
      );

      if (filtered.length === 0) {
        emptyMsg.style.display = "block";
      } else {
        emptyMsg.style.display = "none";
      }

      filtered.forEach((task, idx) => {
        const li = document.createElement("li");
        li.className = "task-item" + (task.completed ? " completed" : "");
        li.style.borderLeftColor = task.color || "#6a82fb";

        const info = document.createElement("div");
        info.className = "task-info";

        // Color tag
        const colorTag = document.createElement("span");
        colorTag.className = "task-color";
        colorTag.style.background = task.color || "#6a82fb";
        info.appendChild(colorTag);

        // Priority
        const priorityTag = document.createElement("span");
        priorityTag.className = "task-priority " + (task.priority || "low");
        priorityTag.textContent =
          (task.priority || "Low").charAt(0).toUpperCase() +
          (task.priority || "Low").slice(1);
        info.appendChild(priorityTag);

        // Title
        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;
        info.appendChild(title);

        // Date
        if (task.date) {
          const date = document.createElement("span");
          date.className = "task-date";
          date.textContent =
            "Due: " + new Date(task.date).toLocaleString();
          info.appendChild(date);
        }

        li.appendChild(info);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Complete button
        const completeBtn = document.createElement("button");
        completeBtn.innerHTML = task.completed ? "✅" : "☑️";
        completeBtn.title = "Mark as completed";
        completeBtn.onclick = () => {
          task.completed = !task.completed;
          renderTasks();
        };
        actions.appendChild(completeBtn);

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.innerHTML = "✏️";
        editBtn.title = "Edit task";
        editBtn.onclick = () => {
          document.getElementById("taskInput").value = task.title;
          document.getElementById("dateInput").value = task.date || "";
          document.getElementById("priorityInput").value = task.priority || "low";
          document.getElementById("colorInput").value = task.color || "#6a82fb";
          editIndex = idx;
        };
        actions.appendChild(editBtn);

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "🗑️";
        deleteBtn.title = "Delete task";
        deleteBtn.onclick = () => {
          tasks.splice(idx, 1);
          renderTasks();
          showNotification("Task deleted!");
        };
        actions.appendChild(deleteBtn);

        li.appendChild(actions);
        list.appendChild(li);
      });
    }

    document.getElementById("addTaskForm").onsubmit = function (e) {
      e.preventDefault();
      const title = document.getElementById("taskInput").value.trim();
      const date = document.getElementById("dateInput").value;
      const priority = document.getElementById("priorityInput").value;
      const color = document.getElementById("colorInput").value;
      if (!title) return;
      if (editIndex !== null) {
        tasks[editIndex].title = title;
        tasks[editIndex].date = date;
        tasks[editIndex].priority = priority;
        tasks[editIndex].color = color;
        showNotification("Task updated!");
        editIndex = null;
      } else {
        tasks.push({ title, date, priority, color, completed: false });
        showNotification("Task added!");
      }
      document.getElementById("addTaskForm").reset();
      renderTasks();
    };

    document.getElementById("searchInput").oninput = function (e) {
      searchTerm = e.target.value;
      renderTasks();
    };

    // Notification for upcoming tasks
    setInterval(() => {
      const now = new Date();
      const soon = tasks.find(
        t =>
          t.date &&
          !t.completed &&
          new Date(t.date) - now < 3600000 &&
          new Date(t.date) - now > 0
      );
      if (soon) {
        showNotification(
          "⏰ Upcoming: " +
            soon.title +
            " at " +
            new Date(soon.date).toLocaleTimeString()
        );
      }
    }, 60000);

    renderTasks();