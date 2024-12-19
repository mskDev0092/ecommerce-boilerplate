import AuthForm from "../components/AuthForm";

export default function Register() {
  const handleRegister = (data: { email: string; password: string }) => {
    // Handle registration logic
    console.log("Register data:", data);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <AuthForm
        title="Register"
        onSubmit={handleRegister}
        buttonText="Register"
      />
    </div>
  );
}
