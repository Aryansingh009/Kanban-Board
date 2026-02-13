import { useState } from "react";
import { useBoardStore } from "../../app/store";
import Column from "./Column";
import { DragDropContext } from "@hello-pangea/dnd";
import { useNavigate } from "react-router-dom";

const BoardPage = () => {
  const { tasks, addTask, moveTask, logout } = useBoardStore();
  const [input, setInput] = useState("");
  const navigate = useNavigate(); // 👈 ADD THIS

  const handleAdd = () => {
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;
    moveTask(draggableId, destination.droppableId);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Kanban Board</h1>

        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>

      <div className="flex mb-6 gap-2">
        <input
          className="border p-2 flex-1 rounded"
          placeholder="New task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-3 gap-4">
          <Column title="To Do" status="todo" tasks={tasks} />
          <Column title="In Progress" status="inprogress" tasks={tasks} />
          <Column title="Done" status="done" tasks={tasks} />
        </div>
      </DragDropContext>
    </div>
  );
};

export default BoardPage;
