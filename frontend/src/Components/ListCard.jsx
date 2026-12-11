import React, { useState } from "react";

const ListCard = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [index, setIndex] = useState(0);
  const handleEdit = () => {};
  const handleDelete = () => {};
  const handleCheckbox = (index) => {
    setTodos((prev)=>(
prev.map((t)=>(
t.index===index?{...t, isCompleted:!t.isCompleted}:t
))
    ))
  };
  const handleAdd = () => {
    if (todo !== " ") {
      setTodos((prev) => [...prev, { index, todo, isCompleted: false }]);
      setIndex((index) => index + 1);
      setTodo("");
    }
  };
  const handleChange = (e) => {
    console.log(`text box value: ${e.target.value}`);
    setTodo(e.target.value);
  };
   return (
    <>
      <div className=" container mx-auto my-5 p-5 rounded-xl min-h-[80vh] bg-amber-200">
        {/* writing zone */}
        <div className="addTodo">
          <h2 className="text-lg font-bold">Add Todo</h2>
          <input
            type="text"
            onChange={handleChange}
            value={todo}
            className="bg-amber-50 w-80"
          />
          <button
            onClick={handleAdd}
            className="bg-amber-600 hover:bg-amber-950 text-amber-50 p-3 py-1 mx-6 rounded-md text-sm font-bold"
          >
            Add
          </button>
        </div>
        {/* list zone */}
        <h2 className="font-bold text-lg">Your Todos</h2>
        <div className="todos">
          {todos.map((t) => (
            <div className="todo flex" key={t.index}>
              <input type="checkbox" checked={t.isCompleted} onChange={()=>{handleCheckbox(t.index)}}/>
              <div className={t.isCompleted===false?"text":"line-through"} >
                {t.todo}
              </div>
              <div className="buttons">
                <button
                  onClick={handleEdit}
                  className="bg-amber-600 hover:bg-amber-950 text-amber-50 p-3 py-1 mx-6 rounded-md text-sm font-bold mx-1"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-amber-600 hover:bg-amber-950 text-amber-50 p-3 py-1 mx-6 rounded-md text-sm font-bold mx-1"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ListCard;
