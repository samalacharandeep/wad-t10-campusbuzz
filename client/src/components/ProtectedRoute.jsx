// F3 · Review · Week 11 · guards a page.
// Guests go to /login. If role="EDITOR" is given, writers see "This page is for the editor".
// Use it in App.jsx:  <Route path="editor" element={<ProtectedRoute role="EDITOR"><EditorLayout /></ProtectedRoute>}>
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute(props) {
  const { user } = useAuth();

  // TODO: no user -> return <Navigate to="/login" />
  // TODO: props.role and user.role !== props.role -> "This page is for the editor. You are logged in as …"
  return props.children;
}
