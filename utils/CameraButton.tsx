"use client";

import React, { useRef } from "react";
import { Camera } from "lucide-react";
import { insertImage$, usePublisher } from "@mdxeditor/editor";

type CameraButtonProps = {
  onPhotoTake: (file: File) => void | Promise<void>;
  className?: string;
};

async function uploadImageToServer(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  
  const res = await fetch('/api/upload-endpoint', {
    method: 'POST',
    body: formData,
  });
  
  const data = await res.json();
  return data.secure_url; 
}

function CameraButton() {
  const insertImage = usePublisher(insertImage$);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCameraCapture = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Optional: Create a temporary local URL for instant UI preview
    const localImageUrl = URL.createObjectURL(file);

    try {
      // 1. Upload the file to your server/CDN
      const uploadedUrl = await uploadImageToServer(file); 
      
      // 2. Insert into the MDXEditor at the cursor
      insertImage({
        
      });
    } catch (error) {
      console.error("Camera upload failed", error);
    }
  };

export function CameraButton({ onPhotoTake, className }: CameraButtonProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    await onPhotoTake(file);

    // limpa o valor para permitir tirar outra foto se quiser
    e.target.value = "";
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={className}
        style={{
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-label="Abrir câmera"
      >
        <Camera size={20} />
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: "none" }}
        onChange={handleChange}
      />
    </>
  );
}
