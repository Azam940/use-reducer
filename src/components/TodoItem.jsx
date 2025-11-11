export default function TodoItem({ todo, dispatch }) {
  return (
    <li style={{ display: "flex", gap: "10px" }}>
      <span>{todo.text}</span>
      <button onClick={() => dispatch({ type: "delete", payload: todo.id })}>
        Ochirish
      </button>
    </li>
  );
}
