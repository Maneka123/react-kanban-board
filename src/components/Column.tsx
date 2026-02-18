import React from "react";
import { Droppable } from "react-beautiful-dnd";
import styled from "styled-components";
import Task from "./Task"; // Make sure this path is correct
import "./scroll.css";

const Container = styled.div`
  background-color: #f4f5f7;
  border-radius: 2.5px;
  width: 300px;
  height: 475px;
  overflow-y: scroll;
  -ms-overflow-style: none;
  border: 1px solid grey;
`;

const ColumnTitle = styled.h3`
  padding: 8px;
  background-color: pink;
  text-align: center;
  position: sticky;
  top: 0;
`;

const TaskList = styled.div<{ isDraggingOver?: boolean }>`
  padding: 3px;
  transition: background-color 0.2s ease;
  background-color: ${(props) => (props.isDraggingOver ? "lightblue" : "#f4f5f7")};
  flex-grow: 1;
  min-height: 100px;
`;

interface TaskData {
  id: string;
  title: string;
  completed?: boolean;
}

interface ColumnProps {
  title: string;
  tasks: TaskData[];
  id: string;
}

export default function Column({ title, tasks, id }: ColumnProps) {
  return (
    <Container className="column">
      <ColumnTitle>{title}</ColumnTitle>

      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <TaskList
            ref={provided.innerRef}
            {...provided.droppableProps}
            isDraggingOver={snapshot.isDraggingOver}
          >
            {tasks.map((task, index) => (
              <Task key={task.id} index={index} task={task} />
            ))}
            {provided.placeholder}
          </TaskList>
        )}
      </Droppable>
    </Container>
  );
}
