import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo } from '../redux/todoSlice';

const TodoForm = () => {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();
  const status = useSelector((state) => state.todos.status);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      dispatch(addTodo(title.trim()));
      setTitle('');
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        disabled={status === 'loading'}
      />
      <button type="submit" disabled={status === 'loading' || !title.trim()}>
        {status === 'loading' ? 'Adding...' : 'Add'}
      </button>
    </form>
  );
};

export default TodoForm;
