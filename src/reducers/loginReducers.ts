export interface LoginState {
  username: string;
  loading: boolean;
  error: string;
}

export type LoginAction =
  | { type: "SET_USERNAME"; payload: string }
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS" }
  | { type: "LOGIN_ERROR"; payload: string };

export const loginInitialState: LoginState = {
  username: "",
  loading: false,
  error: "",
};

export function loginReducer(
  state: LoginState,
  action: LoginAction
): LoginState {
  switch (action.type) {
    case "SET_USERNAME":
      return { ...state, username: action.payload };
    case "LOGIN_START":
      return { ...state, loading: true, error: "" };
    case "LOGIN_SUCCESS":
      return { ...state, loading: false };
    case "LOGIN_ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
