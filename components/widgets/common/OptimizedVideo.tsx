"use client";

import { Box, Skeleton, SxProps, Theme } from "@mui/material";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

interface OptimizedVideoProps {
  src?: string | null;
  fallbackSrc: string;
  aspectRatio?: string;
  borderRadius?: number | string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  controls?: boolean;
  poster?: string;
  sx?: SxProps<Theme>;
}

const isDirectVideoUrl = (url: string): boolean => {
  const clean = url.split("?")[0].toLowerCase();
  return (
    clean.endsWith(".mp4") ||
    clean.endsWith(".webm") ||
    clean.endsWith(".ogg") ||
    clean.endsWith(".mov") ||
    clean.endsWith(".m4v")
  );
};

export default function OptimizedVideo({
  src,
  fallbackSrc,
  aspectRatio = "16 / 9",
  borderRadius = "10px",
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  controls = false,
  poster,
  sx,
}: OptimizedVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const primarySrc = (src || "").trim();
  const hasSeparatePrimary = Boolean(primarySrc && primarySrc !== fallbackSrc);

  const [primaryReady, setPrimaryReady] = useState(false);
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [readySrc, setReadySrc] = useState<string | null>(null);

  // Play reliable fallback immediately while probing primarySrc, then promote once ready
  const activeSrc =
    hasSeparatePrimary && primaryReady && !primaryFailed
      ? primarySrc
      : fallbackSrc;

  const isReady = readySrc === activeSrc;
  const direct = isDirectVideoUrl(activeSrc);
  const probeDirect = hasSeparatePrimary ? isDirectVideoUrl(primarySrc) : false;

  useEffect(() => {
    setPrimaryReady(false);
    setPrimaryFailed(false);
  }, [primarySrc]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (muted) {
      el.muted = true;
    }
    if (el.readyState >= 2) {
      setReadySrc(activeSrc);
      if (autoPlay) {
        el.play().catch(() => {});
      }
    }
  }, [activeSrc, autoPlay, muted]);

  const handleVideoReady = () => {
    setReadySrc(activeSrc);
    const el = videoRef.current;
    if (el && autoPlay) {
      if (muted) el.muted = true;
      el.play().catch(() => {});
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        aspectRatio,
        borderRadius,
        overflow: "hidden",
        backgroundColor: "#ECF8F8",
        ...sx,
      }}
    >
      {!isReady && (
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(13, 95, 110, 0.08)",
            zIndex: 0,
          }}
        />
      )}

      {/* Probe custom API video silently without blocking playback */}
      {hasSeparatePrimary && !primaryReady && !primaryFailed && (
        <div style={{ display: "none" }} aria-hidden="true">
          {probeDirect ? (
            <video
              src={primarySrc}
              muted
              playsInline
              preload="auto"
              onCanPlay={() => setPrimaryReady(true)}
              onError={() => setPrimaryFailed(true)}
            />
          ) : (
            <ReactPlayer
              src={primarySrc}
              autoPlay={false}
              muted={true}
              onReady={() => setPrimaryReady(true)}
              onError={() => setPrimaryFailed(true)}
            />
          )}
        </div>
      )}

      {direct ? (
        <video
          ref={videoRef}
          key={activeSrc}
          src={activeSrc}
          poster={poster}
          autoPlay={autoPlay}
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          controls={controls}
          preload="auto"
          onLoadedData={handleVideoReady}
          onCanPlay={handleVideoReady}
          onError={() => {
            if (activeSrc === primarySrc) {
              setPrimaryFailed(true);
            } else {
              setReadySrc(activeSrc);
            }
          }}
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <Box sx={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <ReactPlayer
            src={activeSrc}
            playing={autoPlay}
            width="100%"
            height="100%"
            autoPlay={autoPlay}
            muted={muted}
            loop={loop}
            playsInline={playsInline}
            controls={controls}
            onReady={() => setReadySrc(activeSrc)}
            onError={() => {
              if (activeSrc === primarySrc) {
                setPrimaryFailed(true);
              } else {
                setReadySrc(activeSrc);
              }
            }}
          />
        </Box>
      )}
    </Box>
  );
}
