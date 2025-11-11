import { useReducer, useState } from "react";
import { todoReducer } from "../reducers/todoReducer";
import TodoItem from "./TodoItem";

export default function Todo() {
  const [text, setText] = useState("");
  const [todos, dispatch] = useReducer(todoReducer, []);

  const addTodo = () => {
    if (!text.trim()) return;
    dispatch({ type: "add", payload: text });
    setText("");
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Yangi todo..."
      />

      <button onClick={addTodo}>Qo‘shish</button>

      <ul>
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
        ))}
      </ul>
    </div>
  );
}
