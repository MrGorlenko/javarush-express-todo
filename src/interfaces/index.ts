type Priority = "low" | "medium" | "high";
type Status = "active" | "done" | "expired" | "postponed";

export interface Todo {
	id: string;
	title: string;
	description: string;
	priority?: Priority;
	createdAt: string;
	updatedAt: string;
	userId: string;
	deadline?: string;
	status?: Status;
}

export type TodoReqBody = Omit<Todo, "id" | "createdAt" | "updatedAt">;

export interface User {
	id: string;
	name: string;
	username: string;
}

export type UserReqBody = Omit<User, "id">;

export interface Password {
	value: string;
	userId: string;
}
