import FileEditor from "./FileEditor.js";
import Task from "./Task.js";

class HandleCommands {

    constructor(commandsAndParameters) {
        this.commandsAndParameters = commandsAndParameters;
        this.fileEditor = new FileEditor();
    }

    addTask(description) {
        if (!description) {
            console.log("Descrição da task não fornecida.");
            return;
        }

        const tasks = this.fileEditor.readAllTasks();

        // Geração simples de ID automático
        const newId = tasks.length > 0
            ? Math.max(...tasks.map(t => t.id)) + 1
            : 1;

        const newTask = new Task(newId, description);

        this.fileEditor.writeTask(newTask);

        console.log("Task adicionada com sucesso:", newTask);
    }

    updateTask(taskId, newDescription) {
        if (!taskId || !newDescription){
            console.log("Lack of task ID or a new description to update");
        }
        
        const tasks = this.fileEditor.readAllTasks();

        const numericId = Number(id);

        const task = tasks.find(t => t.id === numericId);

        if(!task){
            console.log("Can't find task with id" + taskId);
            return;
        }

        task.description = newDescription;
        task.updatedAt = new Date();

        this.fileEditor.saveAllTasks(tasks);

        console.log("Task atualizada com sucesso", Task);

    }

    mainCommandHandler() {
        const command = this.commandsAndParameters[0];

        switch (command) {
            case "add":
                this.addTask(this.commandsAndParameters[1]);
                break;

            case "update":
                this.updateTask(this.commandsAndParameters[1], this.commandsAndParameters[2])
                break;

            case "list":
                console.log("Funcionalidade list ainda não implementada.");
                break;

            case "mark-in-progress":
                console.log("Funcionalidade mark-in-progress ainda não implementada.");
                break;

            case "mark-done":
                console.log("Funcionalidade mark-done ainda não implementada.");
                break;

            default:
                throw new Error("Comando inválido.");
        }
    }
}

export default HandleCommands;
