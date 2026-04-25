import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { auth } from "@/lib/auth";

// Root index.html serves the SPA. The original project used /index.html as login,
// so we keep "/" === Login. If already authenticated, the user lands on the dashboard.
import Login from "./Login";

const Index = () => {
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (auth.isAuthed() && location.pathname === "/") {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate, location.pathname]);
  return <Login />;
};

export default Index;
