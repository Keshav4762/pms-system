import { useState } from "react";
import { login } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const user = login(username, password);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));

      // Role based redirect
      if (user.role === "admin") navigate("/admin");
      else if (user.role === "employee") navigate("/employee");
      else if (user.role === "approver") navigate("/approver");
      else if (user.role === "vendor") navigate("/vendor");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-xl shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-500">Login</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 p-2 border rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Login
        </button>

        <p className="text-sm mt-3 text-gray-500 text-center">
          Try: admin / 123
        </p>
      </form>
    </div>
  );
};

export default Login;