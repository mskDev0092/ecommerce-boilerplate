import AuthForm from "../components/AuthForm";

export default function Signup() {
  const handleSignup = (data: { email: string; password: string }) => {
    // Handle signup logic
    console.log("Signup data:", data);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <AuthForm title="Signup" onSubmit={handleSignup} buttonText="Signup" />
    </div>
  );
}
