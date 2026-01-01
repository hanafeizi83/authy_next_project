"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";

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
    <form action={credentialsAction}>
      <label htmlFor="userName">
        userName
        <input type="text" id="userName" name="userName" />
      </label>
      <label htmlFor="password">
        Password
        <input type="password" id="password" name="password" />
      </label>
      <input type="submit" value="Sign In" />
      {error && <p>{error}</p>}
    </form>
  );
}
