import { Route, Routes, useNavigate } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/Forgotpassword";
import ResetPassword from "./pages/ResetPassword";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import Settings from "./pages/Setting";
import { setNavigate } from "./lib/navigate";

export default function App() {
  const navigate = useNavigate();
  setNavigate(navigate);
  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute />}>
        <Route index element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/email/verify/:code"
        element={<VerifyEmail />}
      />
      <Route
        path="/forgotPassowrd"
        element={<ForgotPassword />}
      />
      <Route
        path="/password/reset"
        element={<ResetPassword />}
      />
    </Routes>
  );
}
