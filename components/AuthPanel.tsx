"use client";

import { Session } from "next-auth";
import { usePathname } from "next/navigation";

const AuthPanel = ({session}:{session:Session | null}) => {
  const pathname = usePathname();
  return (
    <div className="bg-white border-t border-gray-200">
      <div className="text-sm text-brand-secondary/70 space-y-1">
        <p>Current path : {pathname}</p>
        <p>Auth Status :  {session ? 'Loggin in':'Logged Out'}</p>
      </div>
    </div>
  );
};

export default AuthPanel;
