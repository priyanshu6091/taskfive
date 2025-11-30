import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTodos, clearError } from '../redux/todoSlice';
import TodoItem from './TodoItem';

const TodoList = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.todos);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTodos());
    }
  }, [status, dispatch]);

  if (status === 'loading' && items.length === 0) {
    return <div className="loading">Loading todos...</div>;
  }

  return (
    <div className="todo-list">
      {error && (
        <div className="error">
          {error}
          <button onClick={() => dispatch(clearError())} style={{ marginLeft: '10px' }}>
            Dismiss
          </button>
        </div>
      )}
      {items.length === 0 ? (
        <div className="empty-message">
          No tasks yet. Add your first task above!
        </div>
      ) : (
        items.map((todo) => (
          <TodoItem key={todo._id} todo={todo} />
        ))
      )}
    </div>
  );
};

export default TodoList;
