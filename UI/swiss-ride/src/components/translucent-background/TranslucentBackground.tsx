import React from "react";

type TranslucentBackgroundProps = {
  children?: React.ReactNode;
  opacity?: number; // 0 = totalmente transparente, 1 = totalmente opaco
  blur?: number; // desenfoque opcional
  width?: string; // anchura opcional, 100% si no se proporciona
  height?: string; // altura opcional, 100% si no se proporciona
  position?: "relative" | "fixed";
};

const TranslucentBackground: React.FC<TranslucentBackgroundProps> = ({
  children,
  opacity = 0.5,
  blur = 4,
  width = "100%",
  height = "100%",
  position = "fixed",
}) => {
  return (
    <div
      style={{
        position,
        zIndex: 1,
        width,
        height,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: `rgba(255, 255, 255, ${opacity})`,
          backdropFilter: `blur(${blur}px)`,
          WebkitBackdropFilter: `blur(${blur}px)`,
          zIndex: -1,
        }}
      />
      {children}
    </div>
  );
};

export default TranslucentBackground;
