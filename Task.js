class Task {

    constructor(id = null, description = null) {
        this.id = id;
        this.description = description;
        this.status = "todo";
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    // Getters
    getId() {
        return this.id;
    }

    getDescription() {
        return this.description;
    }

    getStatus() {
        return this.status;
    }

    getCreatedAt() {
        return this.createdAt;
    }

    getUpdatedAt() {
        return this.updatedAt;
    }

    // Setters
    setId(id) {
        this.id = id;
    }

    setDescription(description) {
        this.description = description;
        this.markAsUpdated();
    }

    setStatus(status) {
        this.status = status;
        this.markAsUpdated();
    }

    // Atualiza timestamp
    markAsUpdated() {
        this.updatedAt = new Date();
    }
}

export default Task;
