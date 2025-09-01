"use client";
import { useEffect, useRef } from "react";
import SignaturePad from "signature_pad";

export default function SignatureField({ onChange }: { onChange: (dataUrl: string) => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const padRef = useRef<SignaturePad | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      const w = canvas.offsetWidth || 600;
      canvas.width = w * ratio;
      canvas.height = 180 * ratio;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(ratio, ratio);
      padRef.current?.clear();
    };
    padRef.current = new SignaturePad(canvas, { penColor: "#111" });
    window.addEventListener("resize", resize);
    resize();
    return () => { window.removeEventListener("resize", resize); padRef.current?.off(); };
  }, []);

  const clear = () => { padRef.current?.clear(); onChange(""); };
  const save = () => { if (!padRef.current) return; onChange(padRef.current.toDataURL("image/png")); };

  return (
    <div className="space-y-2">
      <canvas ref={canvasRef} className="w-full h-[180px] bg-white rounded-xl shadow" />
      <div className="flex gap-2">
        <button type="button" onClick={clear} className="px-3 py-1 rounded bg-gray-200">ניקוי</button>
        <button type="button" onClick={save} className="px-3 py-1 rounded bg-green-600 text-white">שמור חתימה</button>
      </div>
    </div>
  );
}
