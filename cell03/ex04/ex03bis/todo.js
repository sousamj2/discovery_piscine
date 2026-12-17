const ftList = $("#ft_list");
const newTask = $("#newTask");
const addTask = $("#addTask");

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
    const item = $("<div></div>");
    item.text(task);

    item.on("click", () => {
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


addTask.on("click", () => {
    if (!inputVisible) {
        newTask.show();
        newTask.focus();
        inputVisible = true;
        return;
    }
    
    const task = newTask.val().trim();

    if (task === "")
        return;

    tasks.unshift(task);
    addTaskToDOM(task, true);
    saveTasks();

    newTask.val("");
    newTask.hide();
    inputVisible = false;
});

loadTasks();

tasks.forEach(task => {
    addTaskToDOM(task);
});
