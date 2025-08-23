import React from 'react'
import TodoItems from '../components/TodoItems'
const Todolist = ({SetShowForm,formData,setFormData,searchKey,setSearchKey }) => {
  return (
   <div className="min-h-screen w-full bg-yellow-100 px-4 py-6">
  <h2 className="text-2xl font-bold mb-6 text-center">Todo List</h2>
 <TodoItems SetShowForm ={SetShowForm} searchKey={searchKey} setSearchKey={setSearchKey} formData={formData} setFormData={setFormData} />
</div>

  )
}

export default Todolist