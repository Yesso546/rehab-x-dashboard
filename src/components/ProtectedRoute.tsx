import { Navigate, useLocation } from "react-router-dom";
import { auth } from "@/lib/auth";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  if (!auth.isAuthed()) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }
  return <>{children}</>;
}
