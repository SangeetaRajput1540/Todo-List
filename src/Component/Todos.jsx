import {TodoItem} from './TodoItem'

export const Todos = (props) => {
  return (
    <div className='container my-3'>
      <h3 className='my-3'>Todos List</h3>
      {props.todos.length===0? "NOT todo" :
       props.todos.map((todo, index) => {
            return (
              <TodoItem
                todo={todo}
                key={index}
                onDelete={props.onDelete}
              />
            );
          })}
      
     
    </div>
  )
}
