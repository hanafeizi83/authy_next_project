"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const credentialsAction = async (formData: FormData) => {
    const result = await signIn("credentials", {
      userName: formData.get("userName"),
      password: formData.get("password"),
      redirect: false,
      callbackUrl: "/",
    });
    if (result?.ok) {
      window.location.href = "/";
    }
    if (result?.error) {
      setError("Invalide userName or password");
    }
  };

  return (
    <form className="space-y-3" action={credentialsAction}>
      <label className="sr-only" htmlFor="userName">userName</label>
      <Input
        placeholder="UserName"
        className="InputFeiled"
        type="text"
        id="userName"
        name="userName"
      />
      <label className="sr-only" htmlFor="password">Password</label>
      <Input
        placeholder="Password"
        className="InputFeiled"
        type="password"
        id="password"
        name="password"
      />
      {error && <p>{error}</p>}
      <Button
       className="w-full bg-brand-primary text-gray-900 hover:bg-brand-primary/90 cursor-pointer" 
       type="submit">Sign in</Button>
    </form>
  );
}
