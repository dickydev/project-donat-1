import Button from "../atoms/Button";
import Input from "../atoms/Input";

interface LoginFormProps {
  username: string;
  loading: boolean;
  error?: string;
  onUsernameChange: (value: string) => void;
  onSubmit: () => void;
}

const LoginForm = ({
  username,
  loading,
  error,
  onUsernameChange,
  onSubmit,
}: LoginFormProps) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-6"
    >
      <h2 className="text-3xl font-bold text-center text-indigo-600">Login</h2>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">Username</label>
        <Input
          value={username}
          onChange={(e) => onUsernameChange(e.target.value)}
          placeholder="e.g Bret"
        />

        {/* Conditional Rendering */}
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <Button
          type="submit"
          className="w-full py-3 text-lg"
          disabled={loading}
        >
          {loading ? "Loggin in..." : "Login"}
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;
