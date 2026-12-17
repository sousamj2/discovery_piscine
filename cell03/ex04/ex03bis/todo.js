x 
const ftList = document.getElementById("ft_list");
const newTask = document.getElementById("newTask");
const addTask = document.getElementById("addTask");

let tasks = [];
let inputVisible = false;

const saveTasks = () => {
	document.cookie =
		"ft_list=" + encodeURIComponent(JSON.stringify(tasks)) +
		"; max-age=31536000; path=/; SameSite=Lax";
};

const loadTasks = () => {
	const cookie = document.cookie
		.split("; ")
		.find(row => row.startsWith("ft_list="));

	if (cookie)
		tasks = JSON.parse(
			decodeURIComponent(cookie.substring("ft_list=".length))
		);
};


const addTaskToDOM = (task, atTop = false) => {
    const item = document.createElement("div");
    item.textContent = task;

    item.addEventListener("click", () => {
        if (confirm(`Remove "${task}" from the list?`)) {
            tasks = tasks.filter(t => t !== task);
            item.remove();
            saveTasks();
        }
    });

    if (atTop)
        ftList.prepend(item);
    else
        ftList.append(item);
};


addTask.addEventListener("click", () => {
    if (!inputVisible) {
        newTask.hidden = false;
        newTask.focus();
        inputVisible = true;
        return;
    }
    
    const task = newTask.value.trim();

    if (task === "")
        return;

    tasks.unshift(task);
    addTaskToDOM(task, true);
    saveTasks();

    newTask.value = "";
    newTask.hidden = true;
    inputVisible = false;
});

loadTasks();

tasks.forEach(task => {
    addTaskToDOM(task);
});

// addTask.addEventListener("click", () => {


// 	const task = newTask.value.trim();

// 	if (task === "")
// 		return;

// 	const item = document.createElement("div");
// 	item.textContent = task;

// 	item.addEventListener("click", () => {
// 		if (confirm(`OK para remover "${task}" da lista?`))
// 			item.remove();
// 	});

// 	ftList.prepend(item);

// 	newTask.value = "";
// });
