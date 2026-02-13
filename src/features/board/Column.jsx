import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";

const Column = ({ title, status, tasks }) => {
  const filtered = tasks.filter((t) => t.status === status);

  return (
    <Droppable droppableId={status}>
      {(provided) => (
        <div
          className="bg-white p-4 rounded shadow"
          ref={provided.innerRef}
          {...provided.droppableProps}
        >
          <h2 className="font-semibold mb-4">{title}</h2>

          {filtered.map((task, index) => (
            <TaskCard key={task.id} task={task} index={index} />
          ))}

          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
};

export default Column;
