import { Box, Typography, Stack, Chip } from "@mui/material";
import { motion } from "framer-motion";
// import WorldTradeCenter from "../assets/WTC-Mexico-ftd.webp";
const MotionBox = motion(Box);

// Detailed WTC CDMX skyline SVG
function WTCSkyline() {
  return (
    <svg
      viewBox='0 0 600 220'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      style={{ width: "100%", maxWidth: 560 }}
    >
      {/* Sky glow */}
      <ellipse
        cx='300'
        cy='210'
        rx='280'
        ry='60'
        fill='#FF1493'
        opacity='0.18'
      />

      {/* Background buildings */}
      <rect
        x='10'
        y='100'
        width='50'
        height='118'
        rx='2'
        fill='#FFD700'
        opacity='0.25'
      />
      <rect
        x='540'
        y='90'
        width='50'
        height='128'
        rx='2'
        fill='#FFD700'
        opacity='0.25'
      />
      <rect
        x='70'
        y='80'
        width='60'
        height='138'
        rx='2'
        fill='#FFD700'
        opacity='0.3'
      />
      <rect
        x='470'
        y='75'
        width='60'
        height='143'
        rx='2'
        fill='#FFD700'
        opacity='0.3'
      />

      {/* Mid buildings */}
      <rect
        x='140'
        y='60'
        width='70'
        height='158'
        rx='2'
        fill='#FFD700'
        opacity='0.45'
      />
      <rect
        x='390'
        y='55'
        width='70'
        height='163'
        rx='2'
        fill='#FFD700'
        opacity='0.45'
      />
      <rect
        x='220'
        y='45'
        width='55'
        height='173'
        rx='2'
        fill='#FFD700'
        opacity='0.55'
      />
      <rect
        x='325'
        y='42'
        width='55'
        height='176'
        rx='2'
        fill='#FFD700'
        opacity='0.55'
      />

      {/* Main WTC Tower — center dominant */}
      <rect
        x='246'
        y='12'
        width='108'
        height='206'
        rx='3'
        fill='#FFD700'
        opacity='0.92'
      />
      {/* WTC antenna */}
      <rect x='294' y='0' width='12' height='18' rx='2' fill='#FFD700' />
      <rect x='298' y='-6' width='4' height='10' fill='#FFD700' />

      {/* WTC horizontal band (landmark feature) */}
      <rect
        x='246'
        y='65'
        width='108'
        height='6'
        rx='1'
        fill='white'
        opacity='0.25'
      />
      <rect
        x='246'
        y='105'
        width='108'
        height='6'
        rx='1'
        fill='white'
        opacity='0.25'
      />
      <rect
        x='246'
        y='145'
        width='108'
        height='6'
        rx='1'
        fill='white'
        opacity='0.25'
      />

      {/* WTC Windows grid */}
      {[0, 1, 2, 3].map((col) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
          <rect
            key={`w${col}-${row}`}
            x={256 + col * 24}
            y={20 + row * 22}
            width={14}
            height={14}
            rx='1.5'
            fill='white'
            opacity={Math.random() > 0.35 ? 0.5 : 0.15}
          />
        )),
      )}

      {/* WTC entrance */}
      <rect
        x='283'
        y='188'
        width='34'
        height='30'
        rx='2'
        fill='#B8860B'
        opacity='0.6'
      />

      {/* Flags on top */}
      <rect x='248' y='8' width='3' height='22' fill='#FFD700' opacity='0.7' />
      <rect
        x='251'
        y='8'
        width='14'
        height='9'
        rx='1'
        fill='#FF1493'
        opacity='0.8'
      />
      <rect x='349' y='8' width='3' height='22' fill='#FFD700' opacity='0.7' />
      <rect
        x='352'
        y='8'
        width='14'
        height='9'
        rx='1'
        fill='#FF1493'
        opacity='0.8'
      />

      {/* Ground + road */}
      <rect
        x='0'
        y='216'
        width='600'
        height='4'
        rx='2'
        fill='#FFD700'
        opacity='0.35'
      />
      <rect
        x='0'
        y='212'
        width='600'
        height='4'
        rx='1'
        fill='white'
        opacity='0.08'
      />

      {/* Spotlights beams */}
      <path
        d='M300 210 L220 0'
        stroke='#FFD700'
        strokeWidth='2'
        opacity='0.07'
      />
      <path
        d='M300 210 L380 0'
        stroke='#FFD700'
        strokeWidth='2'
        opacity='0.07'
      />

      {/* Stars */}
      {[
        [50, 20],
        [120, 10],
        [480, 15],
        [550, 25],
        [30, 50],
        [570, 45],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r='2' fill='#FFD700' opacity='0.6' />
      ))}
    </svg>
  );
}

const DETAILS = [
  {
    icon: "📍",
    label: "World Trade Center CDMX",
    sub: "Montecito 38, Nápoles, CDMX",
  },
  {
    icon: "📅",
    label: "Sábado 06 de Junio, 2026",
    sub: "Puertas abiertas desde las 9:00 AM",
  },
  {
    icon: "🎪",
    label: "Salón Principal",
    sub: "Capacidad para cientos de asistentes",
  },
];

export default function VenueSection() {
  return (
    <Box
      component='section'
      sx={{
        position: "relative",
        zIndex: 2,
        py: { xs: 7, md: 10 },
        px: { xs: 2, md: 4 },
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 6 }}
        alignItems='center'
        justifyContent='center'
        maxWidth={1000}
        mx='auto'
      >
        {/* Left: skyline */}
        <MotionBox
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          sx={{ flex: 1, maxWidth: 520 }}
        >
          <Box
            sx={{
              background: "rgba(0,0,0,0.3)",
              backdropFilter: "blur(10px)",
              border: "2px solid rgba(255,215,0,0.35)",
              borderRadius: "28px",
              p: 3,
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            <WTCSkyline />
            <Typography
              sx={{
                textAlign: "center",
                color: "#FFD700",
                fontWeight: 800,
                fontSize: 13,
                letterSpacing: 3,
                textTransform: "uppercase",
                mt: 1.5,
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              World Trade Center · Ciudad de México
            </Typography>
          </Box>
        </MotionBox>

        {/* Right: details */}
        <MotionBox
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          sx={{ flex: 1 }}
        >
          <Typography
            sx={{
              color: "#FFD700",
              fontWeight: 900,
              fontSize: { xs: 22, md: 34 },
              fontFamily: "'Playfair Display', serif",
              mb: 1,
            }}
          >
            La sede del evento
          </Typography>
          <Typography
            sx={{ color: "#FFB0D8", fontSize: 15, mb: 3.5, lineHeight: 1.7 }}
          >
            Celebramos 7 años en el corazón de la Ciudad de México, en uno de
            los recintos más icónicos del país.
          </Typography>

          <Stack spacing={2.5}>
            {DETAILS.map(({ icon, label, sub }) => (
              <MotionBox
                key={label}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300 }}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 2,
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(8px)",
                  border: "1.5px solid rgba(255,215,0,0.3)",
                  borderRadius: "16px",
                  px: 2.5,
                  py: 2,
                }}
              >
                <Typography sx={{ fontSize: 28 }}>{icon}</Typography>
                <Box>
                  <Typography
                    sx={{ color: "#fff", fontWeight: 700, fontSize: 15 }}
                  >
                    {label}
                  </Typography>
                  <Typography sx={{ color: "#FFB0D8", fontSize: 13 }}>
                    {sub}
                  </Typography>
                </Box>
              </MotionBox>
            ))}
          </Stack>

          <Box sx={{ mt: 3.5, display: "flex", flexWrap: "wrap", gap: 1 }}>
            {[
              "Estacionamiento",
              "Acceso CDMX Metro",
              "WiFi",
              "Área de Fotos",
            ].map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size='small'
                sx={{
                  background: "rgba(255,215,0,0.15)",
                  color: "#FFD700",
                  border: "1px solid rgba(255,215,0,0.4)",
                  fontWeight: 600,
                  fontFamily: "'Montserrat', sans-serif",
                }}
              />
            ))}
          </Box>
        </MotionBox>
      </Stack>
    </Box>
  );
}
