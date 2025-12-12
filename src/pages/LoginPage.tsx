import { useReducer } from "react";
import LoginForm from "../components/organisms/LoginForm";
import AuthLayout from "../components/template/AuthLayout/AuthLayout";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { loginReducer, loginInitialState } from "../reducers/loginReducers";
import type { User } from "../types/user";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(loginReducer, loginInitialState);

  const handleLogin = async () => {
    dispatch({ type: "LOGIN_START" });
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const users: User[] = await res.json();
      const user = users.find(
        (user) => user.username.toLowerCase() === state.username.toLowerCase()
      );
      if (!user) {
        dispatch({
          type: "LOGIN_ERROR",
          payload: "User not found",
        });
        return;
      }
      login(user);
      dispatch({ type: "LOGIN_SUCCESS" });
      navigate("/");
    } catch {
      dispatch({
        type: "LOGIN_ERROR",
        payload: "Something went wrong",
      });
    }
  };
  return (
    <AuthLayout>
      <LoginForm
        username={state.username}
        loading={state.loading}
        error={state.error}
        onUsernameChange={(value: string) =>
          dispatch({ type: "SET_USERNAME", payload: value })
        }
        onSubmit={handleLogin}
      />
    </AuthLayout>
  );
}
