import HandleCommands from "./HandleCommands.js";

class TaskCli {

    validateOption(action, options) {
        const lowerCaseAction = action.toLowerCase();
        return options.includes(lowerCaseAction);
    }

    checkAdequateArgsLength(length){
        if (length <=  0){
            console.log("Please provide commands in this format: <action> <(optional) position> <data>");
            return false;
        }
        else if (length > 3){
            console.log("Too many commands: " + length);
            return false;
        }
        else if (length == 0){
            console.log("Too few commands: " + length);
            return false;
        }
        else return true;
    }

    main(args) {

        const isAdequateArgsLength = this.checkAdequateArgsLength(args.length);

        if (!isAdequateArgsLength) {
            return;
        }

        const options = ["add", "update", "delete", "list", "mark-in-progress", "mark-done"];

        try {

            const action = args[0].toLowerCase();
            const isAnOption = this.validateOption(action, options);

            if (isAnOption) {
                const commandsHandler = new HandleCommands(args);
                commandsHandler.mainCommandHandler();
            } else {
                console.log("'" + action + "' is not a valid option. Ending exec.");
                return;
            }

        } catch (err) {
            throw new Error("Unexpected error: " + err.message);
        }
    }
}

// Execução
const args = process.argv.slice(2);
const cli = new TaskCli();
cli.main(args);
