import { Box, Typography, Stack, IconButton, Divider } from "@mui/material";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const SOCIAL = [
  { label: "Facebook", icon: "📘", href: "#" },
  { label: "Instagram", icon: "📸", href: "#" },
  { label: "TikTok", icon: "🎵", href: "#" },
];

export default function Footer() {
  return (
    <Box
      component='footer'
      sx={{
        position: "relative",
        zIndex: 2,
        py: 5,
        px: { xs: 3, md: 6 },
        borderTop: "1px solid rgba(255,255,255,0.12)",
        textAlign: "center",
      }}
    >
      <MotionBox
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Logo text */}
        <Typography
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 900,
            fontSize: { xs: 28, md: 36 },
            color: "#FFD700",
            mb: 0.5,
            animation: "glowText 2.5s ease-in-out infinite",
            "@keyframes glowText": {
              "0%, 100%": {
                textShadow: "0 0 16px #FFD700, 0 0 32px #FFD70066",
              },
              "50%": { textShadow: "0 0 32px #FFD700, 0 0 60px #FF1493" },
            },
          }}
        >
          Wapizima
        </Typography>

        <Typography sx={{ color: "#FFB0D8", fontSize: 14, mb: 3 }}>
          7 años contigo · Sábado 06 de Junio 2026 · WTC CDMX
        </Typography>

        {/* Social */}
        <Stack
          direction='row'
          spacing={2}
          justifyContent='center'
          sx={{ mb: 3 }}
        >
          {SOCIAL.map(({ label, icon, href }) => (
            <Box
              key={label}
              component='a'
              href={href}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.8,
                color: "#FFB0D8",
                fontSize: 14,
                textDecoration: "none",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                transition: "color 0.2s",
                "&:hover": { color: "#FFD700" },
              }}
            >
              {icon} {label}
            </Box>
          ))}
        </Stack>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mb: 3 }} />

        {/* CTA mini */}
        <Box
          component='a'
          href='https://floreciendojuntas.com/detalle-evento/1'
          target='_blank'
          rel='noopener noreferrer'
          sx={{
            display: "inline-block",
            color: "#FFD700",
            fontWeight: 700,
            fontSize: 14,
            fontFamily: "'Montserrat', sans-serif",
            textDecoration: "none",
            border: "1.5px solid rgba(255,215,0,0.4)",
            borderRadius: "40px",
            px: 3,
            py: 1,
            mb: 3,
            transition: "all 0.2s",
            "&:hover": {
              background: "rgba(255,215,0,0.1)",
              borderColor: "#FFD700",
            },
          }}
        >
          🎟️ floreciendojuntas.com/eventos
        </Box>

        <Typography sx={{ color: "rgba(255,255,255,0.25)", fontSize: 12 }}>
          © 2026 Wapizima. Todos los derechos reservados.
        </Typography>
      </MotionBox>
    </Box>
  );
}
