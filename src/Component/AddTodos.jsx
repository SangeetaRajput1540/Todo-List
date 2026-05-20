import { useState } from "react";

export const AddTodos = ({addTodo}) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    if (!title || !desc) {
      alert("Title and Description cannot be empty");
    }else{
      addTodo(title, desc);
      setTitle('');
      setDesc('');
    }
  };

  return (
    <div className='container my-3'>
    <h3 className='text-center'>Add a Todo</h3>
    <form onSubmit={onSubmit}>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">
         Todo Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-control"
          id="title"
          aria-describedby="emailHelp"
        />
      
      </div>
      <div className="mb-3">
        <label htmlFor="decs" className="form-label">
            Todo Description
        </label>
        <input
          type="text"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          className="form-control"
          id="desc"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Add Todo
      </button>
    </form>
    </div>
  );
};
