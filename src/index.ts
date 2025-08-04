import express from "express";
import bodyParser from "body-parser";
import {
	CheckAuth,
	CreateTodo,
	DeleteTodo,
	GetAllTodos,
	GetTodo,
	SignUp,
	UpdateTodo,
	ValidatePassword,
	ValidateSuchTodoExists,
	ValidateTodo,
	ValidateUserNotExist,
} from "./middlewares";

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.post("/todo/create", CheckAuth, ValidateTodo, CreateTodo);

app.get("/todo/all", CheckAuth, GetAllTodos);

app.get("/todo", CheckAuth, ValidateSuchTodoExists, GetTodo);

app.put("/todo/update", CheckAuth, ValidateTodo, UpdateTodo);

app.delete("/todo/delete", CheckAuth, ValidateSuchTodoExists, DeleteTodo);

app.post("/users/create", ValidatePassword, ValidateUserNotExist, SignUp);

app.listen(PORT, () => {
	console.log("APP IS WORKING ON " + PORT + " PORT");
});
