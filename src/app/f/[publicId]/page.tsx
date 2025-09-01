"use client";
import { useState } from "react";
import SignatureField from "@/components/SignaturePad";

export default function PublicForm({ params }: { params: { publicId: string } }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [sig, setSig] = useState(""); const [sent, setSent] = useState(false);

  const submit = async () => {
    // בשלב הזה רק מדמים שליחה מקומית
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId: params.publicId, data: { name, email }, signature: sig }),
    });
    if (res.ok) setSent(true); else alert("שגיאה בשליחה");
  };

  if (sent) return <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow">תודה! ההגשה התקבלה.</div>;

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">טופס חתימה</h1>
      <label className="block">שם הורה<input className="input" value={name} onChange={e=>setName(e.target.value)} /></label>
      <label className="block">דוא"ל<input className="input" value={email} onChange={e=>setEmail(e.target.value)} /></label>
      <div><div className="mb-1">חתימה</div><SignatureField onChange={setSig} /></div>
      <button onClick={submit} className="btn">שליחה</button>
    </div>
  );
}
