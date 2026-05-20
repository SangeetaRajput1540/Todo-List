import Header from './Component/Header';
import { Todos}  from './Component/Todos';
import { Footer } from './Component/Footer';
import { AddTodos } from './Component/AddTodos';
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {About }from './Component/About';

function App() {
  
 if(localStorage.getItem("todos") === null){
  localStorage.setItem("todos", JSON.stringify([]));
 }else{
  var initTodo = JSON.parse(localStorage.getItem("todos"));
 }
 

 const onDelete = (todo) => {
  console.log('I am onDelete of todo', todo);

   setTodos(todos.filter((e) =>{
  return e!== todo;
 }))
 localStorage.setItem("todos", JSON.stringify(todos));
 }
 
 const addTodo = (title, desc) => {
  console.log('I am adding this todo', title, desc);
  
  let s1no;
  if(todos.length === 0){
    s1no = 0;
  }else{
    s1no = todos[todos.length -1].s1no + 1;
  }
   
 
  const myTodo = {
    s1no: s1no,
    title: title,
    desc: desc,
  }
  setTodos([...todos, myTodo]);
  console.log(myTodo); 
 }
 
 const [todos, setTodos] = useState(initTodo);
   useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])


  return (
    < BrowserRouter>
 
       <Header title ='my TodoList' searchBar ={false}/>
        <Routes>
        <Route
          path="/"
          element={
            <>
              <AddTodos addTodo={addTodo} />
              <Todos todos={todos} onDelete={onDelete} />
            </>
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
       <Footer />
      
    </BrowserRouter> 
  )
}

export default App
