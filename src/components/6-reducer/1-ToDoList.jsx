import { useReducer, useState } from "react";

const initialState = {
  todos: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };

    case "DELETE":
      return {
        ...state,
   
        todos: state.todos.filter((_, i) => i !== action.payload),
  
      };

      case "UPDATE":
      return {
        ...state,
        todos: state.todos.map((todo, i) => {
          // Cari index yang pas sesuai payload
          if (i === action.payload.index) {

            return action.payload.newText.trim() !== "" ? action.payload.newText : todo;
          }
          return todo; 
        }),
      };

    default:
      return state;
  }
}

const TodoList = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState("");

  const addTodo = () => {
    dispatch({ type: "ADD", payload: text });
    setText("");
  };
  const handleUpdate = (index, currentText) => {
    // Munculkan kotak pop-up prompt di browser dengan teks lama sebagai default
    const newText = prompt("Ubah tugas kamu:", currentText);
    

    if (newText === null) return; 


    dispatch({
      type: "UPDATE",
      payload: { index, newText },
    });
  };

  return (
    <div>
      <h1>TodoList App</h1>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button onClick={addTodo}>Tambah Todo</button>

    <ul>
        {state.todos.map((todo, index) => (
          <li
            key={index}
            style={{ display: "flex", gap: 10, listStyle: "outside" }}
          >
            {todo}
            
            {/* Di baris ini fungsi onClick berhasil DITAMBAHKAN */}
            <button onClick={() => dispatch({ type: "DELETE", payload: index })}>
              Delete
            </button>

            <button onClick={() => handleUpdate(index, todo)} style={{ backgroundColor: "#ecc94b", border: "none", padding: "4px 8px", borderRadius: "4px", cursor: "pointer" }}>
              Update
            </button>
            
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
