import { auth } from "@/auth";
import AuthPanel from "@/components/AuthPanel";
import React from "react";
interface IDashboardLayoutProp {
  children: React.ReactNode;
}
const DashboardLayout = async ({ children }: IDashboardLayoutProp) => {
  const session = await auth();
  return (
    <div className="min-h-screen">
      <div className="flex max-w-7xl mx-auto">
        <div className="w-64 border-r border-gray-200 min-h-96">
          <nav className="p-4 space-y-2"></nav>
        </div>
        <div className="flex p-6">{children}</div>
      </div>
      <div className="mx-auto max-w-7xl">
        <AuthPanel session={session} />
      </div>
    </div>
  );
};

export default DashboardLayout;
