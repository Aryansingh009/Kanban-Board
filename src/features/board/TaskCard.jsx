import { Draggable } from "@hello-pangea/dnd";
import { useBoardStore } from "../../app/store";

const TaskCard = ({ task, index }) => {
  const deleteTask = useBoardStore((state) => state.deleteTask);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          className="bg-gray-100 p-3 rounded mb-2 flex justify-between items-center"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <span>{task.title}</span>
          <button
            onClick={() => deleteTask(task.id)}
            className="text-red-500 text-sm"
          >
            ✕
          </button>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
