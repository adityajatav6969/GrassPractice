import React, { useState } from 'react';
import './TodoApp.css';

const TodoApp = () => {
  // State for the list of todos (array of strings)
  const [todos, setTodos] = useState([]);
  
  // State for the current text typed in the input box
  const [inputText, setInputText] = useState('');

  // Function to add a new todo to the list
  const addTodo = (e) => {
    e.preventDefault(); // Stop page reload on form submit
    if (inputText.trim() === '') return; // Don't add empty tasks

    // Add new task to the array and clear the input box
    setTodos([...todos, inputText]);
    setInputText('');
  };

  // Function to delete a todo by its index
  const deleteTodo = (indexToDelete) => {
    const remainingTodos = todos.filter((_, index) => index !== indexToDelete);
    setTodos(remainingTodos);
  };

  return (
    <div className="todo-container">
      <h2 className="todo-heading">Simple Todo List</h2>
      
      {/* Form to enter new todo */}
      <form onSubmit={addTodo} className="todo-form">
        <input 
          type="text" 
          placeholder="Write your task here..." 
          className="todo-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit" className="todo-submit-btn">Add Task</button>
      </form>

      {/* Show message if there are no tasks */}
      {todos.length === 0 ? (
        <p className="todo-empty-text">No tasks yet! Add some above.</p>
      ) : (
        /* List of todos */
        <div className="todo-list">
          {todos.map((todo, index) => (
            <div key={index} className="todo-card">
              <span>{todo}</span>
              <button 
                onClick={() => deleteTodo(index)} 
                className="todo-delete-btn"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoApp;

