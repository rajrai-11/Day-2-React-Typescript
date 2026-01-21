import React, {useEffect, useState } from 'react'
import TodoItem from './components/TodoItem'
import AddTodo from './components/AddTodo'
import { getTodos, addTodo, updateTodo, deleteTodo } from './API'

const App: React.FC = () => {
  const [todos, setTodos]= useState<ITodo[]>([])
  useEffect(()=>{
    fetchTodos()
  },[])

  const fetchTodos=():void => {
    getTodos()
    .then(({ data: {todos} } : ITodo[] | any)=> setTodos(todos))
    .catch((err:Error)=>console.log(err))
  }

  const handleSaveTodo= async (e:React.FormEvent, formData: ITodo): Promise<void> => {
    try {
      const response = await addTodo(formData);
      if (response?.status !== 201) {
        throw new Error("Error ToDo not saved.");
      }
      setTodos(response.data?.todos);
    } catch(err) {
      console.log(err)
    }
  }

  const handleUpdateData= async (todo: ITodo): Promise<void> => {
    try {
      const response = await updateTodo(todo);
      if (response?.status !== 200) {
        throw new Error("Error Todo not updated.");
      }
      setTodos(response.data?.todos);
    } catch(err) {
      console.log(err)
    }
  }

  const handleDeleteData = async (_id: string): Promise<void> => {
    try {
      const response = await deleteTodo(_id);
      if (response?.status !== 200) {
        throw new Error("Error Todo not deleted.");
      }
      setTodos(response.data?.todos);
    } catch(err) {
      console.log(err)
    }
  }

  return (
    <main className="App">
      <h1>My Todos</h1>
      <AddTodo saveTodo={handleSaveTodo}/>
      {todos.map((todo:ITodo)=>(
        <TodoItem 
        key={todo._id}
        updateTodo={handleUpdateData}
        deleteTodo={handleDeleteData}
        todo={todo}
        />
      ))}
    </main>
  )
}

export default App;
