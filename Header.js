function Header({ todosCount, completedCount }) {
  return (
    <header className="header">
      <h1>📝 Todo List</h1>
      <div className="info">
        <span>Total: {todosCount}</span>
        <span>✅ Done: {completedCount}</span>
        <span>⏳ Left: {todosCount - completedCount}</span>
      </div>
    </header>
  );
}

export default Header;