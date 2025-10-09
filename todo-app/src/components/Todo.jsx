import React, { useState } from "react";
import styled from "styled-components";

const Todo = () => {
  const [taskList, setTaskList] = useState([]);
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all");

  const handleAddTask = (e) => {
    if (task.trim() === "") return; // avoid empty tasks

    const newTask = { id: Date.now(), text: task, completed: false };
    setTaskList([...taskList, newTask]); // add new task to list

    setTask(""); // clear input after adding
  };

  const filteredTask = taskList.filter((item) => {
    if (filter === "active") {
      return !item.completed;
    }
    if (filter === "completed") {
      return item.completed;
    }

    return true;
  });

  function toggleTask(id) {
    setTaskList(
      taskList.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTaskList(taskList.filter((task) => task.id !== id));
  }

  return (
    <Wrapper>
      <Container>
        <input
          type="text"
          name="task"
          placeholder="Add Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAddTask}> Add Task</button>
      </Container>

      <Container>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </Container>

      {/*   <TaskList>
        {taskList.map((item, index) => (
          <TaskItem key={item.id}> {item.text} {item.completed} </TaskItem>
        ))}
      </TaskList> */}

      <TaskList>
        {filteredTask.map((task) => (
          <TaskItem
            key={task.id}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
            }}
          >
            {task.text}
            <ActionButton onClick={() => toggleTask(task.id)}>
              {task.completed ? "Undo" : "Complete"}
            </ActionButton>
            <DeleteButton onClick={() => deleteTask(task.id)}>❌</DeleteButton>
          </TaskItem>
        ))}
      </TaskList>
    </Wrapper>
  );
};

export default Todo;

const Wrapper = styled.div`
  margin: 2rem;
  font-family: Arial, sans-serif;
`;

const Container = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;

  input {
    flex: 1;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 14px;
  }

  button {
    padding: 8px 12px;
    cursor: pointer;
    border: none;
    background: #007bff;
    color: white;
    font-size: 14px;
    border-radius: 6px;
    transition: background 0.2s;

    &:hover {
      background: #0056b3;
    }
  }
`;

const TaskList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const TaskItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;

  background: ${(props) => (props.completed ? "#e6ffe6" : "#f9f9f9")};
  color: ${(props) => (props.completed ? "#666" : "#222")};
  text-decoration: ${(props) => (props.completed ? "line-through" : "none")};

  margin-bottom: 10px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid #ddd;

  transition: all 0.2s ease;

  &:hover {
    background: ${(props) => (props.completed ? "#d4f5d4" : "#f1f1f1")};
    transform: translateX(4px);
  }

  span {
    flex: 1;
    font-size: 15px;
  }

  div {
    display: flex;
    gap: 8px;
  }
`;

export const ActionButton = styled.button`
  background: ${(props) => (props.complete ? "#ffc107" : "#28a745")};
  color: white;
  border: none;
  border-radius: 6px;
  padding: 6px 10px;
  cursor: pointer;
  font-size: 13px;

  &:hover {
    background: ${(props) => (props.complete ? "#e0a800" : "#218838")};
  }
`;

export const DeleteButton = styled.button`
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 6px 10px;
  cursor: pointer;
  font-size: 13px;

  &:hover {
    background: #c82333;
  }
`;
