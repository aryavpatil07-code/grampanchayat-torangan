import React, { useRef } from "react";
import { Camera, X } from "lucide-react";

/** Reads an image file, resizes to <=256px, returns a compressed data URL. */
function toDataUrl(file: File, max = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export function PhotoUpload({
  value,
  onChange,
  size = 44,
  label = "फोटो अपलोड",
  fallback,
}: {
  value?: string;
  onChange: (v: string | undefined) => void;
  size?: number;
  label?: string;
  fallback?: React.ReactNode;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center gap-2">
      <div
        className="relative rounded-lg overflow-hidden bg-brand-50 border border-line grid place-items-center shrink-0"
        style={{ width: size, height: size }}
      >
        {value ? (
          <>
            <img src={value} alt="" className="h-full w-full object-cover" />
            <button
              onClick={() => onChange(undefined)}
              className="absolute top-0 right-0 bg-black/50 text-white p-0.5 rounded-bl"
              title="काढा"
            >
              <X className="h-3 w-3" />
            </button>
          </>
        ) : (
          fallback ?? <Camera className="h-4 w-4 text-brand-400" />
        )}
      </div>
      <button className="btn-ghost !px-2.5 !py-1.5 text-[12.5px]" onClick={() => ref.current?.click()}>
        <Camera className="h-3.5 w-3.5" /> {label}
      </button>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f) onChange(await toDataUrl(f));
          e.target.value = "";
        }}
      />
    </div>
  );
}
