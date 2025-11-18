import { Navigate } from "react-router-dom";
import { useAuth } from "../contexte/AuthContexte";

export default function Protect({ children, role }) {
  const { user, loading } = useAuth();
  console.log('voici le user:', user, role)

  if (loading) return null;

  if (!user) return <Navigate to="/connexion" replace />;
  if (role && user.status !== role) return <Navigate to="/" replace />;

  return children;
}
