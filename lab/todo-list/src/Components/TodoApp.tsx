import { useState, type ChangeEvent, type SubmitEvent } from "react";
import FormComponent from "./FormComponents";
import TodosContainer from"./TodoContainer";

export interface TodoCardProps{
    id: string;
    title: string;
    checked: boolean;
}
export interface TodoCardFunctions extendsTodoCardProps{}
export default function TodoApp() {
    const [todo, setTodo] = useState<TodoCardProps>({
        id: "",
        title: "",
        checked: false,
    });
  const [todosList, setTodosList] = useState<TodoCardProps[]>([]);
  //1
  const handleFormOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTodo((prevTodo) => ({ ...prevTodo, [e.target.name]: e.target.value }));
  };
  //2
  const handleOnSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (TodoCard.id === "") {
      setTodosList((prevList) => [
        ...prevList,
        {
          id: crypto.randomUUID(),
          title: todo.title,
          checked: false,
        },
      ]);
    } else {
      setTodosList((prevList) =>
        prevList.map((entry) =>
          entry.id === todo.id ? { ...entry, title: todo.title } : { ...entry },
        ),
      );
    }

    setTodo({
      id: "",
      title: "",
      checked: false,
    });
  };
  //3
  const handleTodoCheck = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    setTodosList((prevList) =>
      prevList.map((entry) =>
        entry.id === id
          ? { ...entry, checked: e.target.checked }
          : { ...entry },
      ),
    );
  };
  //4
  const handleDeleteTodo = (id: string) => {
    setTodosList((prevList) => prevList.filter((entry) => entry.id !== id));
  };
  //5
  const handleEditTodo = (id: string) => {
    const todoEntry = todosList.find((entry) => entry.id === id) || {
      title: "",
      id: "",
      checked: false,
    };
    setTodo({ ...todoEntry });
  };
  return (
    <div>
      <h1>Todo List App</h1>
      <FormComponent
        {...todo}
        handleFormOnChange={handleFormOnChange}
        handleOnSubmit={handleOnSubmit}
      />
      <TodosContainer
        todosList={todosList}
        handleTodoCheck={handleTodoCheck}
        handleDeleteTodo={handleDeleteTodo}
        handleEditTodo={handleEditTodo}
      />
    </div>
  );
}
