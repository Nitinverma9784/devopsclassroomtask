const taskPriorities = ["Low", "Medium", "High"];

export function getTasks(tasks, filters = {}) {
    let filteredTasks = tasks.map(task => ({
        ...task,
        priority: taskPriorities.includes(task.priority) ? task.priority : "Medium"
    }));

    return filteredTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function createTask(taskData, existingTasks) {
    if (!taskData.title) {
        throw new Error("Task title is required");
    }

    const newTask = {
        id: `T-${Date.now()}`,
        ...taskData,
        priority: taskPriorities.includes(taskData.priority) ? taskData.priority : "Medium",
        status: taskData.status || "Active",
        createdAt: new Date().toISOString()
    };

    return [...existingTasks, newTask];
}