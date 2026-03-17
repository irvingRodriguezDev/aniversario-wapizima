import { useEffect, useState } from "react";
import { Box } from "@mui/material";

const COLORS = [
  "#FFD700",
  "#FF1493",
  "#FF69B4",
  "#FFFFFF",
  "#FF85C2",
  "#FFE066",
  "#FFA500",
];
const rand = (a, b) => a + Math.random() * (b - a);

export default function Confetti({ count = 120 }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    setPieces(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: rand(0, 100),
        delay: rand(0, 8),
        duration: rand(5, 11),
        size: rand(6, 16),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: rand(0, 360),
        isCircle: Math.random() > 0.5,
      })),
    );
  }, [count]);

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
        "@keyframes fall": {
          "0%": { transform: "translateY(-20px) rotate(0deg)", opacity: 1 },
          "80%": { opacity: 0.7 },
          "100%": { transform: "translateY(110vh) rotate(720deg)", opacity: 0 },
        },
      }}
    >
      {pieces.map((p) => (
        <Box
          key={p.id}
          sx={{
            position: "absolute",
            left: `${p.x}%`,
            top: "-20px",
            width: p.isCircle ? p.size : p.size * 0.6,
            height: p.isCircle ? p.size : p.size * 1.5,
            borderRadius: p.isCircle ? "50%" : "2px",
            background: p.color,
            opacity: 0.9,
            animation: `fall ${p.duration}s ${p.delay}s linear infinite`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </Box>
  );
}
