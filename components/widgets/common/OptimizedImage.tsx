"use client";

import { Box, Skeleton, SxProps, Theme } from "@mui/material";
import Image, { ImageProps, StaticImageData } from "next/image";
import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";

interface OptimizedImageProps
  extends Omit<ImageProps, "src" | "onLoad" | "onError"> {
  src: string | StaticImageData;
  fallbackSrc?: string | StaticImageData;
  containerSx?: SxProps<Theme>;
  skeletonVariant?: "rectangular" | "rounded" | "circular";
  skeletonBg?: string;
  hideSkeleton?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

const DEFAULT_SKELETON_SX: SxProps<Theme> = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  zIndex: 0,
};

export default function OptimizedImage({
  src,
  fallbackSrc,
  alt,
  fill,
  width,
  height,
  style,
  className,
  priority = false,
  loading,
  quality = 75,
  fetchPriority,
  decoding = "async",
  containerSx,
  skeletonVariant = "rectangular",
  skeletonBg = "rgba(13, 95, 110, 0.08)",
  hideSkeleton = false,
  onLoad,
  onError,
  ...rest
}: OptimizedImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | StaticImageData | null>(
    null
  );
  const [loadedSrc, setLoadedSrc] = useState<string | StaticImageData | null>(
    null
  );

  const activeSrc = failedSrc === src && fallbackSrc ? fallbackSrc : src;
  const isLoaded = loadedSrc === activeSrc;
  const effectiveLoading = loading ?? (priority ? "eager" : "lazy");

  const setImgNode = useCallback(
    (node: HTMLImageElement | null) => {
      imgRef.current = node;
      if (node && node.complete && node.naturalWidth > 0) {
        setLoadedSrc(activeSrc);
      }
    },
    [activeSrc]
  );

  useEffect(() => {
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setLoadedSrc(activeSrc);
    }
  }, [activeSrc]);

  const borderRadius =
    style && typeof style === "object" && "borderRadius" in style
      ? (style as CSSProperties).borderRadius
      : undefined;

  const imageElement = (
    <Image
      {...rest}
      ref={setImgNode}
      src={activeSrc}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      priority={priority}
      loading={effectiveLoading}
      fetchPriority={fetchPriority ?? (priority ? "high" : "auto")}
      decoding={decoding}
      quality={quality}
      className={className}
      style={{
        ...style,
        opacity: isLoaded ? 1 : 0,
        transition: style?.transition
          ? `${style.transition}, opacity 0.2s ease-out`
          : "opacity 0.2s ease-out",
        position: fill ? "absolute" : "relative",
        zIndex: style?.zIndex ?? 1,
      }}
      onLoad={() => {
        setLoadedSrc(activeSrc);
        onLoad?.();
      }}
      onError={() => {
        if (fallbackSrc && activeSrc !== fallbackSrc) {
          setFailedSrc(src);
        } else {
          setLoadedSrc(activeSrc);
        }
        onError?.();
      }}
    />
  );

  if (fill) {
    return (
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderRadius,
          ...containerSx,
        }}
      >
        {!isLoaded && !hideSkeleton && (
          <Skeleton
            variant={skeletonVariant}
            animation="wave"
            sx={{
              ...DEFAULT_SKELETON_SX,
              bgcolor: skeletonBg,
              borderRadius,
            }}
          />
        )}
        {imageElement}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-block",
        ...(style?.width ? { width: style.width } : {}),
        ...(style?.height ? { height: style.height } : {}),
        overflow: borderRadius ? "hidden" : undefined,
        borderRadius,
        ...containerSx,
      }}
    >
      {!isLoaded && !hideSkeleton && (
        <Skeleton
          variant={skeletonVariant}
          animation="wave"
          sx={{
            ...DEFAULT_SKELETON_SX,
            bgcolor: skeletonBg,
            borderRadius,
          }}
        />
      )}
      {imageElement}
    </Box>
  );
}
