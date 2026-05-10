"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { loginRequest } from "@/services/auth/auth.service";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();

  const setAccessToken =
    useAuthStore((state) => state.setAccessToken);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const data = await loginRequest(
        username,
        password
      );

      setAccessToken(data.access);

      alert("Login exitoso");

      router.push("/dashboard");

    } catch (error) {
      console.error(error);

      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="w-[400px] border rounded-2xl p-10 shadow-lg">

        <h1 className="text-3xl font-bold mb-6 text-center">
          ERP Login
        </h1>

        <input
          type="text"
          placeholder="Usuario"
          className="w-full border p-3 rounded-lg mb-4"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full border p-3 rounded-lg mb-4"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white p-3 rounded-lg"
        >
          Iniciar sesión
        </button>

      </div>

    </div>
  );
}