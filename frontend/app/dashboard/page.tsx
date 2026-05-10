"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function DashboardPage() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/test/")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Dashboard ERP
      </h1>

      <div className="p-5 border rounded-xl">
        <p>{message}</p>
      </div>
    </div>
  );
}