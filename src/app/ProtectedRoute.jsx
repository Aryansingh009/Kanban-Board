import { Navigate } from "react-router-dom";
import { useBoardStore } from "./store";

const ProtectedRoute = ({ children }) => {
  const user = useBoardStore((state) => state.user);

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
