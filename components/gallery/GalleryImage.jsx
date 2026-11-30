"use client";

import { useState } from "react";
import Image from "next/image";
import s from "./GalleryImage.module.css";

// A picture that fills its parent. If the file is missing it shows a placeholder instead of breaking.
export default function GalleryImage({ src, alt, sizes, fit = "cover" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={s.missing}>
        <span>PHOTO COMING SOON</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      style={{ objectFit: fit }}
      onError={() => setFailed(true)}
    />
  );
}