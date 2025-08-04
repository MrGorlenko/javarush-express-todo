import { Password, Todo, User, UserReqBody } from "../interfaces";
import { generateIdForArray } from "../utils";

export class Todos {
	private todos: Todo[];

	constructor(todos: Todo[]) {
		this.todos = todos;
	}

	getTodos(): Todo[] {
		return this.todos;
	}

	getTodoById(todoId: string) {
		try {
			const checkSuchTodoExists = this.checkIsSuchTodoExists(todoId);
			if (!checkSuchTodoExists) return false;
			else return this.todos.find((todo) => todo.id === todoId) || false;
		} catch (error: any) {
			console.log("ERROR: ", error);
			return false;
		}
	}

	checkIsSuchTodoExists(todoId: string) {
		return this.todos.some((todo) => todo.id === todoId);
	}

	addTodo(todo: Todo) {
		try {
			const suchTodoExists = this.checkIsSuchTodoExists(todo.id);
			if (suchTodoExists) throw new Error("SUCH TODO EXISTS");
			this.todos.push(todo);
		} catch (error) {
			console.log("ERROR: ", error);
		}
	}

	editTodo(todo: Todo) {
		try {
			const suchTodoExists = this.checkIsSuchTodoExists(todo.id);
			if (!suchTodoExists) throw new Error("SUCH TODO DOES NOT EXISTS");

			const indexOfTodoToEdit = this.todos.map((t) => t.id).indexOf(todo.id);
			this.todos[indexOfTodoToEdit] = todo;
		} catch (error) {
			console.log("ERROR: ", error);
		}
	}

	deleteTodo(todoId: string) {
		try {
			const suchTodoExists = this.checkIsSuchTodoExists(todoId);
			if (!suchTodoExists) throw new Error("SUCH TODO DOES NOT EXISTS");

			const indexOfTodoToDelete = this.todos.map((t) => t.id).indexOf(todoId);
			this.todos.splice(indexOfTodoToDelete, 1);
		} catch (error) {
			console.log("ERROR: ", error);
		}
	}

	generateId() {
		return generateIdForArray(this.todos);
	}
}

export class Users {
	private users: User[];
	private passwords: Password[];

	constructor(users: User[]) {
		this.users = users;
		this.passwords = [];
	}

	createNewUser(userReqBody: UserReqBody, password: string) {
		const id = this.generateIdForUser();
		const user: User = {
			id: id,
			...userReqBody,
		};
		const newPassword: Password = {
			userId: id,
			value: password,
		};
		this.users.push(user);
		this.passwords.push(newPassword);
		return user;
	}

	getUser(userId: string) {
		return this.users.find((user) => user.id === userId);
	}

	getUserByUsername(username: string) {
		return this.users.find((user) => user.username === username);
	}

	checkPasswordIsValid(password: string, userId: string) {
		const passwordOfUser = this.passwords.find((p) => p.userId === userId);
		return passwordOfUser?.value === password;
	}

	checkSuchUserExistsByUsername(userReqBody: UserReqBody) {
		return this.users.some((user) => user.username === userReqBody.username);
	}

	generateIdForUser() {
		return generateIdForArray(this.users);
	}

	static validatePassword(password: string) {
		return password.length > 4;
	}
}
