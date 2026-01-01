import { auth } from "@/auth";
import AuthPanel from "@/components/AuthPanel";

export default async function Home() {
  const session = await auth();
  return (
    <div className="min-h-screen">
      <div className="overflow-hidden mx-auto mx-w-7xl w-full">
        <div className="p-6 min-h-96 relative">
          <div className="space-y-4">
            <h1 className="font-bold text-xl text-brand-secondary">
              Welcome to Authy
            </h1>
            <p className="text-brand-secondary/70 ">
              This is public page accessible to everyone.
            </p>
          </div>
        </div>
        <AuthPanel session={session}/>
      </div>
    </div>
  );
}
