import { BrowserRouter, Routes, Route, Link, NavLink, useParams, useNavigate, Outlet } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users/:id" element={<UserProfile />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="overview" element={<Overview />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} /> {/* 404 Route */}
      </Routes>
    </BrowserRouter>
  );
}

function Navbar() {
  return (
    <nav>
      <NavLink to="/" style={({ isActive }) => ({ color: isActive ? "blue" : "black" })}>
        Home
      </NavLink>{" "}
      <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? "blue" : "black" })}>
        About
      </NavLink>{" "}
      <NavLink to="/dashboard" style={({ isActive }) => ({ color: isActive ? "blue" : "black" })}>
        Dashboard
      </NavLink>{" "}
      <NavLink to="/login" style={({ isActive }) => ({ color: isActive ? "blue" : "black" })}>
        Login
      </NavLink>
    </nav>
  );
}

function Home() {
  return <h1>Welcome to the Home Page</h1>;
}

function About() {
  return <h1>About Us</h1>;
}

function UserProfile() {
  const { id } = useParams();
  return <h1>User Profile: {id}</h1>;
}

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Link to="overview">Overview</Link> | <Link to="settings">Settings</Link>
      <Outlet />
    </div>
  );
}

function Overview() {
  return <h2>Dashboard Overview</h2>;
}

function Settings() {
  return <h2>Dashboard Settings</h2>;
}

function Login() {
  const navigate = useNavigate();
  const handleLogin = () => {
    navigate("/dashboard");
  };
  return <button onClick={handleLogin}>Log In</button>;
}

function NotFound() {
  return <h1>404 - Page Not Found</h1>;
}

export default App;