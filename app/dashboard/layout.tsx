import { auth } from "@/auth";
import AuthPanel from "@/components/AuthPanel";
import DashboardNavLink from "@/components/DashboardNavLink";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

interface IDashboardLayoutProp {
  children: ReactNode;
}
const DashboardLayout = async ({ children }: IDashboardLayoutProp) => {
  const session = await auth();
  console.log(session);
  

  if(!session){
    redirect('/login')
  }
  return (
    <div className="min-h-screen">
      <div className="flex max-w-7xl mx-auto">
        <div className="w-64 border-r border-gray-200 min-h-96">
          <nav className="p-4 gap-2 flex flex-col">
            <DashboardNavLink href="/dashboard" name="Overview"/>
            <DashboardNavLink href="/dashboard/profile" name="Profile"/>
            <DashboardNavLink href="/dashboard/settings" name="Settings"/>
          </nav>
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
