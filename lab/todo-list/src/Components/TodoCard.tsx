import { TodoCardFuncions } from "./TodoApp";

export default function TodoCard((
    id,
    checked,
    title,
    handleTodoCheck,
    handleDeleteTodo,
    handleEditTodo,
): TodoCardFuncions){
    return(
        <div>
            <input
            type ="checkbox"
            name ="checked"
            id="checked"
            checked = {checked}
            onChange={(e)=>handleTodoCheck(e,id)}
            />
            <span>{title}</span>
            <button onClick ={()=> handDeleteTodo(id)}>Delete</button>
            <button onClick ={()=> handEditTodo(id)}>Edit</button>
        </div>
    )
}