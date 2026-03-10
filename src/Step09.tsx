import { useState } from "react";
import type { ChangeEvent, MouseEvent } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

function Step09() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;

    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setText(e.target.value);
  };

  const handleAddClick = (e: MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    addTodo();
  };

  return (
    <div>
      <input
        type="text"
        value={text}
        placeholder="할 일을 입력하세요"
        onChange={handleChange}
      />
      <button onClick={handleAddClick}>추가</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)}>
            {todo.done ? <s>{todo.text}</s> : todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Step09;
