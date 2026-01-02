import { auth } from "@/auth";
import AuthPanel from "@/components/AuthPanel";
import { LoginForm } from "@/components/LoginForm";
import { redirect } from "next/navigation";

const LoginPage = async () => {
  const session = await auth();

  if (session) {
    redirect("/");
  }
  
  return (
    <div className="min-h-screen">
      <div className="overflow-hidden mx-auto mx-w-7xl w-full">
        <div className="flex items-center justify-center min-h-96">
          <div className="space-y-4 w-full max-w-md p-6">
            <h1 className="font-bold text-xl text-brand-secondary">Login</h1>
            <p className="text-brand-secondary/70 ">
              Please login to access your account
            </p>
            <LoginForm />
          </div>
        </div>
        <AuthPanel session={session} />
      </div>
    </div>
  );
};

export default LoginPage;
