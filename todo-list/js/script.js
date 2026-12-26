const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const remainingTasks = document.getElementById("remaining-tasks");

// Chargement des tâches sauvegardées
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Affichage des tâches
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.text;
        const editButton = document.createElement("button");
        editButton.textContent = "Modifier";

        editButton.addEventListener("click", function() {
            const newText = prompt("Modifier votre tâche :", task.text);

            if (newText !== null && newText.trim() !== "") {
                tasks[index].text = newText.trim();
                saveTasks();
            }
        });

        // Bouton pour terminer une tâche
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Annuler" : "Terminer";

        completeButton.addEventListener("click", function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        });

        // Bouton pour supprimer une tâche
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
        });

       li.appendChild(span);
li.appendChild(editButton);
li.appendChild(completeButton);
li.appendChild(deleteButton);
        taskList.appendChild(li);
    });

    const remaining = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    remainingTasks.textContent = "Tâches restantes : " + remaining;
}

// Sauvegarde des tâches
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Ajouter une tâche
addButton.addEventListener("click", function() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Veuillez saisir une tâche !");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
});

// Ajouter une tâche avec la touche Entrée
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addButton.click();
    }
});

// Affichage initial
displayTasks();