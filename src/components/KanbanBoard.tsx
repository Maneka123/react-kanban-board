import React, { useState, useEffect } from "react";
import { DragDropContext, DropResult } from "react-beautiful-dnd";
import Column from "./Column";

// Define task type
interface TaskData {
  id: string;
  title: string;
  completed: boolean;
}

export default function KanbanBoard() {
  const [completed, setCompleted] = useState<TaskData[]>([]);
  const [incomplete, setIncomplete] = useState<TaskData[]>([]);

  // Fetch tasks from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((res) => res.json())
      .then((data: any[]) => {
        const tasks: TaskData[] = data.map((task) => ({
          id: task.id.toString(),
          title: task.title,
          completed: task.completed,
        }));

        // Separate into completed and incomplete
        setCompleted(tasks.filter((task) => task.completed));
        setIncomplete(tasks.filter((task) => !task.completed));
      });
  }, []);

  // Helper functions
  const findItemById = (id: string, array: TaskData[]) =>
    array.find((item) => item.id === id);

  const removeItemById = (id: string, array: TaskData[]) =>
    array.filter((item) => item.id !== id);

  // Handle drag and drop
  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return; // Dropped outside any column
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return; // Dropped in same place

    // Determine source and destination arrays
    const sourceList =
      source.droppableId === "1"
        ? incomplete
        : source.droppableId === "2"
        ? completed
        : completed; // fallback

    const destList =
      destination.droppableId === "1"
        ? incomplete
        : destination.droppableId === "2"
        ? completed
        : completed;

    const task = findItemById(draggableId, [...incomplete, ...completed]);
    if (!task) return;

    // Remove from source
    const newSource = removeItemById(draggableId, sourceList);
    if (source.droppableId === "1") setIncomplete(newSource);
    else setCompleted(newSource);

    // Toggle completed flag if moving between lists
    const updatedTask =
      destination.droppableId === "2"
        ? { ...task, completed: true }
        : { ...task, completed: false };

    // Add to destination
    const newDest = [...destList];
    newDest.splice(destination.index, 0, updatedTask);

    if (destination.droppableId === "1") setIncomplete(newDest);
    else setCompleted(newDest);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <h2 style={{ textAlign: "center" }}>Progress Board</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: "row",
        }}
      >
        <Column title="TO DO" tasks={incomplete} id="1" />
        <Column title="Done" tasks={completed} id="2" />
        <Column title="Backlog" tasks={completed} id="3" />
      </div>
    </DragDropContext>
  );
}
