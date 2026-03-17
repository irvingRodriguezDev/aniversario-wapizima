import { Box } from "@mui/material";

/**
 * MarqueeRow — infinite horizontal scroll using pure CSS animation.
 * Props:
 *   children      — items to scroll
 *   speed         — px/s (default 40)
 *   direction     — "left" | "right" (default "left")
 *   pauseOnHover  — boolean (default true)
 *   gap           — gap between items in px (default 0)
 */
export default function MarqueeRow({
  children,
  speed = 40,
  direction = "left",
  pauseOnHover = true,
  gap = 0,
  style = {},
}) {
  // We duplicate children so the loop is seamless
  const items = Array.isArray(children) ? children : [children];
  const count = items.length;

  // Duration: we pick a fixed wide canvas and divide by speed
  const CANVAS = count * 220; // approximate total width in px
  const duration = CANVAS / speed;

  const animName = `marquee-${direction}-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <Box
      sx={{
        overflow: "hidden",
        width: "100%",
        ...style,
        [`@keyframes ${animName}`]: {
          "0%": {
            transform:
              direction === "left" ? "translateX(0)" : "translateX(-50%)",
          },
          "100%": {
            transform:
              direction === "left" ? "translateX(-50%)" : "translateX(0)",
          },
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          width: "max-content",
          animation: `${animName} ${duration}s linear infinite`,
          ...(pauseOnHover && {
            "&:hover": { animationPlayState: "paused" },
          }),
          gap: `${gap}px`,
        }}
      >
        {/* Original set */}
        {items}
        {/* Duplicate set for seamless loop */}
        {items.map((child, i) =>
          child ? { ...child, key: `dup-${child.key ?? i}` } : null,
        )}
      </Box>
    </Box>
  );
}
