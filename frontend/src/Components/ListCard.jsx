import React from "react";

const ListCard = () => {
  const handleEdit=()=>{}
  const handleDelete=()=>{}
  return (
    <>
      <div className=" container mx-auto my-5 p-5 rounded-xl min-h-[80vh] bg-amber-200">
        <div className="addTodo">
          <h2 className="text-lg font-bold">Add Todo</h2>
          <input type="text" className="bg-amber-50 w-80"/>
          <button className="bg-amber-600 hover:bg-amber-950 text-amber-50 p-3 py-1 mx-6 rounded-md text-sm font-bold">Add</button>
        </div>
        <h2 className="font-bold text-lg">Your Todos</h2>
        <div className="todos">
          <div className="todo flex">
            <div className="text  bg-blue-400">Lorem ipsum dolor sit, amet consectetur adipisicing elit. In quia, dolores blanditiis ipsam repudiandae accusantium perspiciatis voluptatum maxime adipisci deleniti sapiente dolorum tenetur ipsa eum nostrum molestias, impedit saepe eos.</div>
            <div className="buttons  bg-emerald-400">
              <button onClick={handleEdit} className="bg-amber-600 hover:bg-amber-950 text-amber-50 p-3 py-1 mx-6 rounded-md text-sm font-bold mx-1">Edit</button>
              <button onClick={handleDelete} className="bg-amber-600 hover:bg-amber-950 text-amber-50 p-3 py-1 mx-6 rounded-md text-sm font-bold mx-1">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ListCard;
