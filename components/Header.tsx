import { auth, signOut } from "@/auth";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import NavLink from "./NavLink";
import { Button } from "./ui/button";

const Header = async () => {
  const session = await auth();
  return (
    <div className="bg-white p-4 border-b border-gray-200 dark:border-gray-800 w-full">
      <div className="max-w-7xl flex items-center justify-between mx-auto">
        <div className="flex gap-3">
          <NavLink href="/" name="Home" />
          {session ? (
            <>
              <NavLink
                href={"/dashboard"}
                name="Dashboard"
                matchPattern="dashboard"
              />
              <form
                action={async () => {
                  "use server";
                  await signOut();
                }}
              >
                <Button
                  type="submit"
                  variant="ghost"
                  className="text-brand-secondary hover:bg-gray-100"
                >
                  Log out
                </Button>
              </form>
            </>
          ) : (
            <NavLink href={"/login"} name="Login" />
          )}
        </div>
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "w-2 h-2 rounded-full",
              session ? "bg-green-700" : "bg-red-700"
            )}
          ></div>
          <span>{session ? "Athenticated" : "Not Athenticated"}</span>
        </div>
      </div>
    </div>
  );
};

export default Header;
