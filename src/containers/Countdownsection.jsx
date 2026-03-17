import { useEffect, useState } from "react";
import { Box, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const EVENT_DATE = new Date("2026-06-06T10:00:00");

function TimeUnit({ value, label, delay }) {
  return (
    <MotionBox
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.07 }}
      sx={{
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(12px)",
        border: "2px solid rgba(255,215,0,0.55)",
        borderRadius: "20px",
        px: { xs: 2.5, md: 3.5 },
        py: { xs: 2, md: 2.5 },
        minWidth: { xs: 80, md: 100 },
        textAlign: "center",
        boxShadow: "0 8px 32px rgba(255,20,147,0.25)",
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: 42, md: 56 },
          fontWeight: 900,
          fontFamily: "'Playfair Display', serif",
          color: "#FFD700",
          textShadow: "0 0 20px rgba(255,215,0,0.7)",
          lineHeight: 1,
        }}
      >
        {String(value ?? 0).padStart(2, "0")}
      </Typography>
      <Typography
        sx={{
          color: "#FFE0F0",
          fontSize: { xs: 11, md: 13 },
          fontWeight: 700,
          letterSpacing: 2.5,
          mt: 0.8,
          textTransform: "uppercase",
          fontFamily: "'Montserrat', sans-serif",
        }}
      >
        {label}
      </Typography>
    </MotionBox>
  );
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calc = () => {
      const diff = EVENT_DATE - new Date();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Días", value: timeLeft.days, delay: 0 },
    { label: "Horas", value: timeLeft.hours, delay: 0.1 },
    { label: "Minutos", value: timeLeft.minutes, delay: 0.2 },
    { label: "Segundos", value: timeLeft.seconds, delay: 0.3 },
  ];

  return (
    <Box
      component='section'
      sx={{
        position: "relative",
        zIndex: 2,
        py: { xs: 7, md: 9 },
        px: 2,
        textAlign: "center",
      }}
    >
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          sx={{
            color: "#FFD700",
            fontWeight: 900,
            fontSize: { xs: 18, md: 26 },
            letterSpacing: 4,
            textTransform: "uppercase",
            fontFamily: "'Montserrat', sans-serif",
            mb: 0.5,
            animation: "glowText 2.2s ease-in-out infinite",
            "@keyframes glowText": {
              "0%, 100%": {
                textShadow: "0 0 16px #FFD700, 0 0 32px #FFD70066",
              },
              "50%": { textShadow: "0 0 32px #FFD700, 0 0 60px #FF1493" },
            },
          }}
        >
          ⏳ El evento más esperado...
        </Typography>
        <Typography
          sx={{ color: "#FFB0D8", fontSize: { xs: 14, md: 16 }, mb: 4 }}
        >
          Cuenta regresiva para el 7° Aniversario Wapizima
        </Typography>
      </MotionBox>

      <Stack
        direction='row'
        spacing={{ xs: 1.5, md: 2.5 }}
        justifyContent='center'
        flexWrap='wrap'
        useFlexGap
      >
        {units.map((u) => (
          <TimeUnit key={u.label} {...u} />
        ))}
      </Stack>
    </Box>
  );
}
