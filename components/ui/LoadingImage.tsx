"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import styles from "./LoadingImage.module.css";

export default function LoadingImage({ src, alt, className, onLoad, onError, ...props }: ImageProps) {
  const [finishedSource, setFinishedSource] = useState<ImageProps["src"]>();
  const pending = finishedSource !== src;

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      className={className ? `${styles.image} ${className}` : styles.image}
      data-image-pending={pending ? "" : undefined}
      onLoad={(event) => {
        setFinishedSource(src);
        onLoad?.(event);
      }}
      onError={(event) => {
        setFinishedSource(src);
        onError?.(event);
      }}
    />
  );
}
