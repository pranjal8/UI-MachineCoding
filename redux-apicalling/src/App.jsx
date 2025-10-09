import React from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "./redux/todoSlice";

function App() {
  const dispatch = useDispatch();
  const { isLoading, isError, data } = useSelector((state) => state.todo);

  return (
    <div>
      <button onClick={(e) => dispatch(fetchTodos())}> Fetch Todos </button>

      {isLoading && <p>Loading...</p>}
      {isError && <p style={{ color: "red" }}>Something went wrong!</p>}

      {/* {data &&
        data.map((item) => (
          <li key={item.id}>
            {" "}
          {item.userId}  {item.title} - {item.completed ? "✅" : "❌"}
          </li>
        ))} */}

      {data && (
        <table
          border="1"
          cellPadding="10"
          style={{ marginTop: "20px", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Title</th>
              <th>Completed</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.userId}</td>
                <td>{item.title}</td>
                <td>{item.completed ? "✅" : "❌"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
