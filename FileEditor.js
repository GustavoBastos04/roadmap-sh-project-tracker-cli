import fs from "fs";
import path from "path";

class FileEditor {

    constructor() {
        this.jsonPath = path.resolve("./tasks.json");
    }

    readAllTasks() {
        try {
            if (!fs.existsSync(this.jsonPath)) {
                return [];
            }

            const data = fs.readFileSync(this.jsonPath, "utf-8");
            return JSON.parse(data);

        } catch (err) {
            throw new Error("Erro ao ler tasks: " + err.message);
        }
    }

    writeTask(task) {
        try {
            let tasks = [];

            if (fs.existsSync(this.jsonPath)) {
                const data = fs.readFileSync(this.jsonPath, "utf-8");
                tasks = JSON.parse(data);
            }

            tasks.push(task);

            fs.writeFileSync(
                this.jsonPath,
                JSON.stringify(tasks, null, 2), // null,2 = indentado
                "utf-8"
            );

        } catch (err) {
            throw new Error("Erro ao escrever tasks: " + err.message);
        }
    }
}

export default FileEditor;
