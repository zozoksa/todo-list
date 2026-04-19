import { useState, useRef, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Header from './Header';
import CompletedPage from './CompletedPage';

function Home({ todos, setTodos }) {
  const inputRef = useRef();
  const completedCount = todos.filter(todo => todo.completed).length;

  const handleAdd = () => {
    if (inputRef.current.value) {
      setTodos([...todos, { text: inputRef.current.value, completed: false }]);
      inputRef.current.value = "";
    }
  }

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  }

  const handleComplete = (index) => {
    setTodos(todos.map((todo, i) => 
      i === index ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  return (
    <div className="App">
      <h1 style={{ textAlign: "center", color: "white", margin: "20px 0" }}>🏠 Home</h1>
      <Header todosCount={todos.length} completedCount={completedCount} />

      <ul>
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            <span>{todo.text}</span>
            <div className="actions">
              <button onClick={() => handleComplete(index)}>
                {todo.completed ? "↩️" : "✅"}
              </button>
              <button onClick={() => handleDelete(index)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="input-area">
        <input ref={inputRef} placeholder="Enter a new todo"/>
        <button onClick={handleAdd}>Add</button>
      </div>

      <Link to="/completed" className="nav-link">View Completed →</Link>
    </div>
  );
}

function App() {
  // ✅ تحميل البيانات من localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ حفظ البيانات تلقائيًا
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home todos={todos} setTodos={setTodos} />} />
        <Route path="/completed" element={<CompletedPage todos={todos} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;