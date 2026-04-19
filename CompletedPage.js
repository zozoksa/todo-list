import { Link } from 'react-router-dom';

function CompletedPage({ todos }) {
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="App">
      <h2>✅ Completed Todos</h2>
      <ul>
        {completedTodos.length === 0 ? (
          <p style={{ color: "white", textAlign: "center" }}>No completed todos yet!</p>
        ) : (
          completedTodos.map((todo, index) => (
            <li key={index} className="completed">
              <span>{todo.text}</span>
            </li>
          ))
        )}
      </ul>
      <Link to="/" className="nav-link">← Back to Home</Link>
    </div>
  );
}

export default CompletedPage;