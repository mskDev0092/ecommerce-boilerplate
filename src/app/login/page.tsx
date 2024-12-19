import AuthForm from "../components/AuthForm";

export default function Login() {
  const handleLogin = (data: { email: string; password: string }) => {
    // Handle login logic
    console.log("Login data:", data);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <AuthForm title="Login" onSubmit={handleLogin} buttonText="Login" />
    </div>
  );
}
