"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const DashboardNavLink = ({ href, name }: { href: string; name: string }) => {
  const pathname = usePathname();
  
  const isActive=pathname === href
  return (
    <Link
      href={href}
      className={cn(
         isActive ?
          "bg-brand-accent text-brand-secondary"
          : 'text-brand-/70 hover:bg-gray-100','rounded-md px-3 py-2 w-full font-medium'
      )}
    >
      {name}
    </Link>
  );
};

export default DashboardNavLink;
