import { useState } from "react";
import { useBoardStore } from "../../app/store";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [name, setName] = useState("");
  const login = useBoardStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!name.trim()) return;
    login(name);
    navigate("/board");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="bg-white p-8 rounded shadow-lg w-80">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Kanban Login
        </h2>

        <input
          className="w-full border p-2 mb-4 rounded"
          placeholder="Enter username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
