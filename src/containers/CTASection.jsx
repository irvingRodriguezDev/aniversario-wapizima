import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  InputAdornment,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

const MotionBox = motion(Box);

const INPUT_SX = {
  "& .MuiOutlinedInput-root": {
    background: "rgba(255,255,255,0.1)",
    borderRadius: "14px",
    color: "#fff",
    fontFamily: "'Montserrat', sans-serif",
    "& fieldset": { borderColor: "rgba(255,215,0,0.35)" },
    "&:hover fieldset": { borderColor: "rgba(255,215,0,0.7)" },
    "&.Mui-focused fieldset": { borderColor: "#FFD700", borderWidth: 2 },
  },
  "& .MuiInputLabel-root": {
    color: "#FFB0D8",
    fontFamily: "'Montserrat', sans-serif",
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#FFD700" },
  "& .MuiInputAdornment-root": { color: "#FFD700" },
};

export default function CTASection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (form.name && form.email) {
      setSubmitted(true);
    }
  };

  return (
    <Box
      component='section'
      id='registro'
      sx={{
        position: "relative",
        zIndex: 2,
        py: { xs: 8, md: 11 },
        px: { xs: 2, md: 4 },
        background: "rgba(0,0,0,0.18)",
      }}
    >
      <MotionBox
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        sx={{
          maxWidth: 620,
          mx: "auto",
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(18px)",
          border: "2px solid rgba(255,215,0,0.4)",
          borderRadius: "36px",
          p: { xs: 3.5, md: 5.5 },
          boxShadow:
            "0 24px 64px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,215,0,0.1)",
          textAlign: "center",
        }}
      >
        {/* Decorative SVG ticket icon */}
        <Box sx={{ mb: 2, display: "flex", justifyContent: "center" }}>
          <svg
            width='64'
            height='64'
            viewBox='0 0 64 64'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <rect
              x='4'
              y='16'
              width='56'
              height='32'
              rx='6'
              fill='#FFD700'
              opacity='0.15'
            />
            <rect
              x='4'
              y='16'
              width='56'
              height='32'
              rx='6'
              stroke='#FFD700'
              strokeWidth='2'
            />
            {/* Ticket cutouts */}
            <circle cx='4' cy='32' r='6' fill='#C2006B' />
            <circle cx='60' cy='32' r='6' fill='#C2006B' />
            {/* Dashed divider */}
            <line
              x1='22'
              y1='32'
              x2='42'
              y2='32'
              stroke='#FFD700'
              strokeWidth='1.5'
              strokeDasharray='3 3'
            />
            {/* Star on ticket */}
            <path
              d='M32 22l2 5.5h6l-5 3.5 2 5.5-5-3.5-5 3.5 2-5.5-5-3.5h6z'
              fill='#FFD700'
              opacity='0.85'
            />
          </svg>
        </Box>

        <Typography
          sx={{
            color: "#fff",
            fontWeight: 900,
            fontSize: { xs: 24, md: 34 },
            fontFamily: "'Playfair Display', serif",
            mb: 1,
          }}
        >
          ¡Asegura tu lugar!
        </Typography>
        <Typography
          sx={{
            color: "#FFB0D8",
            fontSize: { xs: 14, md: 16 },
            mb: 4,
            lineHeight: 1.7,
          }}
        >
          Únete al{" "}
          <Box component='span' sx={{ color: "#FFD700", fontWeight: 800 }}>
            7° Aniversario Wapizima
          </Box>
          . El evento beauty más grande del año.
        </Typography>

        <AnimatePresence mode='wait'>
          {!submitted ? (
            <MotionBox
              key='form'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Stack spacing={2.5} sx={{ mb: 3 }}>
                <TextField
                  label='Tu nombre completo'
                  name='name'
                  value={form.name}
                  onChange={handleChange}
                  fullWidth
                  sx={INPUT_SX}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>👤</InputAdornment>
                    ),
                  }}
                />
                <TextField
                  label='Tu correo electrónico'
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  fullWidth
                  sx={INPUT_SX}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>📧</InputAdornment>
                    ),
                  }}
                />
                <TextField
                  label='WhatsApp (opcional)'
                  name='phone'
                  value={form.phone}
                  onChange={handleChange}
                  fullWidth
                  sx={INPUT_SX}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>📱</InputAdornment>
                    ),
                  }}
                />
              </Stack>

              {/* Pre-register button */}
              <Button
                fullWidth
                onClick={handleSubmit}
                variant='contained'
                sx={{
                  background:
                    "linear-gradient(90deg, #FF1493, #FF69B4, #FF1493)",
                  backgroundSize: "200%",
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: { xs: 15, md: 18 },
                  borderRadius: "60px",
                  py: 1.8,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  fontFamily: "'Montserrat', sans-serif",
                  boxShadow: "0 8px 32px rgba(255,20,147,0.5)",
                  mb: 2,
                  "&:hover": {
                    transform: "scale(1.04)",
                    boxShadow: "0 16px 48px rgba(255,20,147,0.75)",
                    background:
                      "linear-gradient(90deg, #FF69B4, #FF1493, #FF69B4)",
                    backgroundSize: "200%",
                  },
                  transition: "all 0.25s",
                }}
              >
                💌 &nbsp;Pre-registrarme
              </Button>

              {/* Direct buy button */}
              <Button
                fullWidth
                component='a'
                href='https://floreciendojuntas.com/detalle-evento/1'
                target='_blank'
                rel='noopener noreferrer'
                variant='outlined'
                sx={{
                  color: "#FFD700",
                  borderColor: "rgba(255,215,0,0.6)",
                  borderWidth: 2,
                  fontWeight: 900,
                  fontSize: { xs: 14, md: 17 },
                  borderRadius: "60px",
                  py: 1.7,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  fontFamily: "'Montserrat', sans-serif",
                  "&:hover": {
                    borderColor: "#FFD700",
                    background: "rgba(255,215,0,0.12)",
                    transform: "scale(1.03)",
                    boxShadow: "0 8px 32px rgba(255,215,0,0.35)",
                  },
                  transition: "all 0.25s",
                  textDecoration: "none",
                }}
              >
                🎟️ &nbsp;Comprar boleto ahora →
              </Button>
            </MotionBox>
          ) : (
            <MotionBox
              key='success'
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <Alert
                severity='success'
                sx={{
                  background: "rgba(255,215,0,0.15)",
                  border: "2px solid #FFD700",
                  color: "#FFD700",
                  borderRadius: "16px",
                  fontSize: 15,
                  fontFamily: "'Montserrat', sans-serif",
                  mb: 2,
                  "& .MuiAlert-icon": { color: "#FFD700" },
                }}
              >
                ¡{form.name}, tu pre-registro fue recibido! 🎉 Te contactaremos
                pronto.
              </Alert>
              <Button
                component='a'
                href='https://floreciendojuntas.com/detalle-evento/1'
                target='_blank'
                rel='noopener noreferrer'
                fullWidth
                sx={{
                  background: "linear-gradient(90deg, #FFD700, #FFA500)",
                  color: "#7A0044",
                  fontWeight: 900,
                  fontSize: 16,
                  borderRadius: "60px",
                  py: 1.8,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  fontFamily: "'Montserrat', sans-serif",
                  boxShadow: "0 8px 32px rgba(255,215,0,0.5)",
                  "&:hover": {
                    transform: "scale(1.04)",
                    boxShadow: "0 16px 48px rgba(255,215,0,0.7)",
                  },
                  transition: "all 0.25s",
                  textDecoration: "none",
                }}
              >
                🎟️ Ir a comprar mi boleto →
              </Button>
            </MotionBox>
          )}
        </AnimatePresence>

        <Typography
          sx={{ color: "rgba(255,255,255,0.4)", fontSize: 13, mt: 3 }}
        >
          📅 Sábado 6 de Junio 2026 · WTC Ciudad de México
        </Typography>
      </MotionBox>
    </Box>
  );
}
