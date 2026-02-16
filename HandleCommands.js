import FileEditor from "./FileEditor.js";
import Task from "./Task.js";

class HandleCommands {

    constructor(commandsAndParameters) {
        this.commandsAndParameters = commandsAndParameters;
        this.fileEditor = new FileEditor();
    }

    listTasks(filter){
        let tasks = this.fileEditor.readAllTasks();
        if(filter) {
            tasks = tasks.filter(t => t.status == filter)
        }
        tasks.forEach(task => {
            console.log("Task id: " + task.id);
            console.log("description: " + task.description);
            console.log("status: "+ task.status);
            console.log("createdAt: " + new Date(task.createdAt).toLocaleString("pt-BR"));
            console.log("updatedAt: " + new Date(task.updatedAt).toLocaleString("pt-BR") + "\n");
        });
    }

    deleteTask(taskId){
        
        if (!taskId){
            console.log("Lack of task ID to update");
        }

        const tasks = this.fileEditor.readAllTasks();
        const numericId = Number(taskId);
        const task = tasks.find(t => t.id === numericId);

        if(!task){
            console.log("Can't find task with id" + taskId);
            return;
        }
        
        const updatedTasks = tasks.filter(t => t.id !== numericId);
        this.fileEditor.saveAllTasks(updatedTasks);
        console.log("Task deleted successfully.");
    }

    addTask(description) {
        if (!description) {
            console.log("Not having task description.");
            return;
        }

        const tasks = this.fileEditor.readAllTasks();

        // Geração simples de ID automático
        const newId = tasks.length > 0
            ? Math.max(...tasks.map(t => t.id)) + 1
            : 1;

        const newTask = new Task(newId, description);

        this.fileEditor.writeTask(newTask);

        console.log("Task added successfully:", newTask);
    }

    updateTask(taskId, newDescription) {
        if (!taskId || !newDescription){
            console.log("Lack of task ID or a new description to update");
        }
        
        const tasks = this.fileEditor.readAllTasks();

        const numericId = Number(taskId);

        const task = tasks.find(t => t.id === numericId);

        if(!task){
            console.log("Can't find task with id" + taskId);
            return;
        }

        task.description = newDescription;
        task.updatedAt = new Date();
        
        this.fileEditor.saveAllTasks(tasks);

        console.log("Task updated successfully!", Task);

    }

    updateStatus(taskId, newStatus) {
        if (!taskId || !newStatus){
            console.log("Lack of task ID or new status to update");
        }

        const tasks = this.fileEditor.readAllTasks();
        const numericId = Number(taskId);
        const task = tasks.find(t => t.id === numericId);
        if(!task){
            console.log("Can't find task with id" + taskId);
            return;
        }

        task.status = newStatus;
        task.updatedAt = new Date();
        this.fileEditor.saveAllTasks(tasks);

        console.log("Task status updated successfully!", Task);
    }

    mainCommandHandler() {
        const command = this.commandsAndParameters[0];

        switch (command) {
            case "add":
                this.addTask(this.commandsAndParameters[1]);
                break;

            case "update":
                this.updateTask(this.commandsAndParameters[1], this.commandsAndParameters[2]);
                break;
            
            case "delete":
                this.deleteTask(this.commandsAndParameters[1]);
                break;
            case "list":
                this.listTasks(this.commandsAndParameters[1]);
                break;

            case "mark-in-progress":
                this.updateStatus(this.commandsAndParameters[1], "in-progress")
                break;

            case "mark-done":
                this.updateStatus(this.commandsAndParameters[1], "done")
                break;

            default:
                throw new Error("Invalid command.");
        }
    }
}

export default HandleCommands;
