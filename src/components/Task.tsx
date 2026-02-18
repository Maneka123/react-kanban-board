import React from "react";
import { Draggable } from "react-beautiful-dnd";
import styled from "styled-components";

// Props for container styling
interface ContainerProps {
  isDragging?: boolean;
  isDraggable?: boolean;
  isBacklog?: boolean;
}

// Props for a task
interface TaskData {
  id: string;
  title: string;
}

interface TaskProps extends ContainerProps {
  task: TaskData;
  index: number;
}

// Function to determine background color
function bgcolorChange(props: ContainerProps) {
  if (props.isDragging) return "lightgreen";
  if (props.isDraggable) return props.isBacklog ? "#F2F7D5" : "#DCDCDC";
  return props.isBacklog ? "#F2D7D5" : "#FFFADA";
}

// Styled container
const Container = styled.div<ContainerProps>`
  border-radius: 10px;
  padding: 8px;
  margin: 0 10px 8px 10px;
  min-height: 90px;
  background-color: ${(props) => bgcolorChange(props)};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

// Styled text content
const TextContent = styled.div`
  text-align: center;
  font-weight: 500;
`;

// Avatar and Icons (example)
const Avatar = styled.img`
  width: 24px;
  height: 24px;
  border-radius: 50%;
`;

const Icons = styled.div`
  display: flex;
  justify-content: flex-end;
  padding-top: 4px;
`;

export default function Task({ task, index, ...rest }: TaskProps) {
  return (
    <Draggable draggableId={task.id} index={index} key={task.id}>
      {(provided, snapshot) => (
        <Container
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging}
          {...rest}
          style={{
            ...provided.draggableProps.style,
            boxShadow: snapshot.isDragging
              ? "0 2px 8px rgba(0,0,0,0.2)"
              : "none",
          }}
        >
          {/* Top Row with ID */}
          <div style={{ display: "flex", justifyContent: "flex-start", padding: 2 }}>
            <span>
              <small>#{task.id} </small>
            </span>
          </div>

          {/* Title */}
          <div style={{ display: "flex", justifyContent: "center", padding: 2 }}>
            <TextContent>{task.title}</TextContent>
          </div>

          {/* Avatar/Icon */}
          <Icons>
            <Avatar src={`https://joesch.moe/api/v1/random?key=${task.id}`} />
          </Icons>
        </Container>
      )}
    </Draggable>
  );
}
