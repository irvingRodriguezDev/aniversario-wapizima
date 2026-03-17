import { Box, Typography, Paper } from "@mui/material";
import { motion } from "framer-motion";
import MarqueeRow from "../components/MarqueeRow";
import {
  IconMusic,
  IconTrophy,
  IconGift,
  IconClasses,
  IconDynamics,
  IconNail,
} from "../icons/ActivityIcons";

const MotionBox = motion(Box);

const ACTIVITIES = [
  {
    Icon: IconMusic,
    title: "Música en Vivo",
    color: "#FF1493",
    desc: "DJ y artistas en escena",
  },
  {
    Icon: IconTrophy,
    title: "Premios",
    color: "#FFD700",
    desc: "Reconocimientos especiales",
  },
  {
    Icon: IconGift,
    title: "Rifas",
    color: "#FF69B4",
    desc: "Sorpresas increíbles",
  },
  {
    Icon: IconClasses,
    title: "Clases",
    color: "#FF85C2",
    desc: "Aprende con los mejores",
  },
  {
    Icon: IconDynamics,
    title: "Dinámicas",
    color: "#FFA500",
    desc: "Actividades interactivas",
  },
  {
    Icon: IconNail,
    title: "Beauty Zone",
    color: "#FF4081",
    desc: "Nail art y tendencias",
  },
];

function ActivityCard({ Icon, title, color, desc }) {
  return (
    <MotionBox
      whileHover={{ scale: 1.07, y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
      sx={{ mx: 2, flexShrink: 0 }}
    >
      <Paper
        elevation={0}
        sx={{
          background: "rgba(255,255,255,0.09)",
          backdropFilter: "blur(12px)",
          border: `2px solid rgba(255,255,255,0.18)`,
          borderRadius: "24px",
          px: 3.5,
          py: 3,
          minWidth: 180,
          textAlign: "center",
          transition: "border-color 0.3s, box-shadow 0.3s, background 0.3s",
          "&:hover": {
            borderColor: color,
            boxShadow: `0 16px 40px ${color}55`,
            background: `${color}18`,
          },
        }}
      >
        <Box sx={{ mb: 1.5, display: "flex", justifyContent: "center" }}>
          <Box
            sx={{
              position: "relative",
              width: 72,
              height: 72,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${color}44 0%, transparent 70%)`,
                animation: "iconGlow 2.5s ease-in-out infinite alternate",
                "@keyframes iconGlow": {
                  "0%": { transform: "scale(0.9)", opacity: 0.6 },
                  "100%": { transform: "scale(1.2)", opacity: 1 },
                },
              }}
            />
            <Icon size={52} color='#FFD700' />
          </Box>
        </Box>
        <Typography
          sx={{
            color: "#fff",
            fontWeight: 800,
            fontSize: 15,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            fontFamily: "'Montserrat', sans-serif",
            mb: 0.5,
          }}
        >
          {title}
        </Typography>
        <Typography sx={{ color: "#FFB0D8", fontSize: 12 }}>{desc}</Typography>
      </Paper>
    </MotionBox>
  );
}

export default function ActivitiesSection() {
  return (
    <Box
      component='section'
      sx={{
        position: "relative",
        zIndex: 2,
        py: { xs: 7, md: 9 },
        overflow: "hidden",
      }}
    >
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        sx={{ textAlign: "center", mb: 5, px: 2 }}
      >
        <Typography
          sx={{
            color: "#fff",
            fontWeight: 900,
            fontSize: { xs: 24, md: 38 },
            fontFamily: "'Playfair Display', serif",
            mb: 1,
          }}
        >
          ¿Qué vas a vivir?
        </Typography>
        <Typography sx={{ color: "#FFB0D8", fontSize: { xs: 14, md: 16 } }}>
          Un evento lleno de emociones, aprendizaje y diversión
        </Typography>
      </MotionBox>

      {/* Row 1 — left */}
      <Box sx={{ mb: 2 }}>
        <MarqueeRow speed={40} direction='left' pauseOnHover>
          {ACTIVITIES.map((a) => (
            <ActivityCard key={a.title} {...a} />
          ))}
        </MarqueeRow>
      </Box>

      {/* Row 2 — right */}
      <MarqueeRow speed={30} direction='right' pauseOnHover>
        {[...ACTIVITIES].reverse().map((a) => (
          <ActivityCard key={a.title + "_rev"} {...a} />
        ))}
      </MarqueeRow>
    </Box>
  );
}
