# Task tracker

It is a simples task tracker as part of one of the assessments in roadmap.sh. Link: https://roadmap.sh/projects/task-tracker

## Ways to use
First you need node on your machine. Next, you can use it with the following commands:

// Adding a new task
node TaskCli.js add "Buy groceries"

// Updating and deleting tasks
node TaskCli.js update 1 "Buy groceries and cook dinner"
node TaskCli.js delete 1

// Marking a task as in progress or done
node TaskCli.js mark-in-progress 1
node TaskCli.js mark-done 1

// Listing all tasks
node TaskCli.js list

/// Listing tasks by status
node TaskCli.js list done
node TaskCli.js list todo
node TaskCli.js list in-progress
