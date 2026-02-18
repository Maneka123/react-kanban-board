import React from "react";
import KanbanBoard from "./components/KanbanBoard";
import Task from "./components/Task";

export default function App() {
  return (
    <div className="App">
      {/* index is a number, task.id is a string */}
      
      <KanbanBoard />
    </div>
  );
}
