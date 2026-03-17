import { Box, Typography, Button, Stack } from "@mui/material";
import { motion } from "framer-motion";

const MotionBox = motion(Box);
const MotionTypography = motion(Typography);

// Floating ribbon SVG decoration
function Ribbon() {
  return (
    <Box
      sx={{
        position: "absolute",
        top: "2%",
        right: { xs: "-40px", md: "-20px" },
        width: { xs: 120, md: 180 },
        height: { xs: 350, md: 500 },
        pointerEvents: "none",
        zIndex: 1,
        opacity: 0.55,
        filter: "blur(1px)",
        animation: "ribbonFloat 5s ease-in-out infinite alternate",
        "@keyframes ribbonFloat": {
          "0%": { transform: "rotate(-8deg) translateY(0px)" },
          "100%": { transform: "rotate(8deg) translateY(30px)" },
        },
      }}
    >
      <svg viewBox='0 0 180 500' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path
          d='M90 0 C140 60, 170 140, 160 220 C150 300, 100 340, 90 420 C80 340, 30 300, 20 220 C10 140, 40 60, 90 0Z'
          fill='url(#ribbonGrad)'
        />
        <defs>
          <linearGradient
            id='ribbonGrad'
            x1='0'
            y1='0'
            x2='180'
            y2='500'
            gradientUnits='userSpaceOnUse'
          >
            <stop offset='0%' stopColor='#FF1493' />
            <stop offset='50%' stopColor='#FF69B4' />
            <stop offset='100%' stopColor='#FF1493' />
          </linearGradient>
        </defs>
      </svg>
    </Box>
  );
}

// Sparkle dot
function Sparkle({ sx }) {
  return (
    <Box
      sx={{
        position: "absolute",
        width: 10,
        height: 10,
        borderRadius: "50%",
        background: "#FFD700",
        boxShadow: "0 0 10px 5px #FFD700",
        animation: "sparkle 1.8s ease-in-out infinite alternate",
        "@keyframes sparkle": {
          "0%": { opacity: 0.3, transform: "scale(0.7)" },
          "100%": { opacity: 1, transform: "scale(1.5)" },
        },
        ...sx,
      }}
    />
  );
}

export default function HeroSection() {
  return (
    <Box
      component='section'
      sx={{
        position: "relative",
        zIndex: 2,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: { xs: 2, md: 4 },
        pt: { xs: 8, md: 10 },
        pb: 6,
        overflow: "hidden",
      }}
    >
      <Ribbon />
      <Sparkle sx={{ top: "10%", left: "6%" }} />
      <Sparkle sx={{ top: "18%", right: "10%", width: 7, height: 7 }} />
      <Sparkle
        sx={{
          top: "55%",
          left: "4%",
          width: 14,
          height: 14,
          animationDelay: "0.6s",
        }}
      />
      <Sparkle
        sx={{
          top: "65%",
          right: "6%",
          width: 8,
          height: 8,
          animationDelay: "1s",
        }}
      />

      {/* 7 */}
      <MotionBox
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
        sx={{
          fontSize: { xs: "160px", sm: "220px", md: "280px" },
          fontWeight: 900,
          fontFamily: "'Playfair Display', serif",
          lineHeight: 0.8,
          background:
            "linear-gradient(145deg, #FFE566 0%, #FFD700 40%, #B8860B 70%, #FFD700 100%)",
          backgroundSize: "400px 100%",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 8px 40px rgba(255,215,0,0.65))",
          animation: "numberBounce 4s ease-in-out 1.2s infinite",
          "@keyframes numberBounce": {
            "0%, 100%": { transform: "scale(1) rotate(-1.5deg)" },
            "50%": { transform: "scale(1.05) rotate(1.5deg)" },
          },
          position: "relative",
          zIndex: 3,
          mb: -2,
        }}
      >
        7
      </MotionBox>

      {/* Años */}
      <MotionTypography
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        sx={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: { xs: "32px", md: "56px" },
          color: "#fff",
          textShadow: "0 2px 24px rgba(255,20,147,0.8)",
          letterSpacing: 4,
          zIndex: 3,
        }}
      >
        Años
      </MotionTypography>

      {/* ANIVERSARIO */}
      <MotionTypography
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.7 }}
        sx={{
          fontSize: { xs: "38px", sm: "56px", md: "80px" },
          fontWeight: 900,
          fontFamily: "'Montserrat', sans-serif",
          letterSpacing: "0.08em",
          background: "linear-gradient(180deg,#fff 0%,#e0e0e0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.4))",
          zIndex: 3,
          mb: 2,
        }}
      >
        ANIVERSARIO
      </MotionTypography>

      {/* Wapizima Badge */}
      <MotionBox
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", bounce: 0.4 }}
        sx={{
          fontSize: { xs: "28px", md: "52px" },
          fontWeight: 900,
          fontFamily: "'Playfair Display', serif",
          color: "#fff",
          background: "rgba(255,20,147,0.22)",
          backdropFilter: "blur(12px)",
          border: "3px solid rgba(255,255,255,0.3)",
          borderRadius: "60px",
          px: { xs: 4, md: 7 },
          py: 1.2,
          mb: 4,
          zIndex: 3,
          animation: "pulseBadge 3s ease-in-out 1.5s infinite",
          "@keyframes pulseBadge": {
            "0%, 100%": { boxShadow: "0 0 24px rgba(255,215,0,0.4)" },
            "50%": {
              boxShadow:
                "0 0 56px rgba(255,215,0,0.8), 0 0 80px rgba(255,20,147,0.5)",
            },
          },
          letterSpacing: 2,
        }}
      >
        Wapizima
      </MotionBox>

      {/* Date & Venue cards */}
      <MotionBox
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.7 }}
        sx={{ zIndex: 3 }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent='center'
          alignItems='center'
        >
          {/* Date card */}
          <Box
            sx={{
              background: "rgba(0,0,0,0.38)",
              backdropFilter: "blur(14px)",
              border: "2px solid rgba(255,215,0,0.6)",
              borderRadius: "20px",
              px: 4,
              py: 2,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                color: "#FFD700",
                fontWeight: 800,
                fontSize: 11,
                letterSpacing: 3,
                textTransform: "uppercase",
                mb: 0.5,
              }}
            >
              Sábado
            </Typography>
            <Typography
              sx={{
                color: "#fff",
                fontWeight: 900,
                fontSize: 44,
                fontFamily: "'Playfair Display', serif",
                lineHeight: 1,
              }}
            >
              06
            </Typography>
            <Typography
              sx={{
                color: "#FFD700",
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: 2,
              }}
            >
              JUNIO
            </Typography>
            <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: 20 }}>
              2026
            </Typography>
          </Box>

          {/* WTC card */}
          <Box
            sx={{
              background: "rgba(0,0,0,0.38)",
              backdropFilter: "blur(14px)",
              border: "2px solid rgba(255,215,0,0.6)",
              borderRadius: "20px",
              px: 4,
              py: 2,
              textAlign: "left",
              minWidth: 220,
            }}
          >
            {/* Mini WTC skyline SVG */}
            <Box sx={{ mb: 1 }}>
              <svg
                width='100'
                height='40'
                viewBox='0 0 100 40'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                {/* Main WTC tower */}
                <rect
                  x='40'
                  y='5'
                  width='20'
                  height='33'
                  rx='1'
                  fill='#FFD700'
                  opacity='0.9'
                />
                <rect x='47' y='2' width='6' height='8' rx='1' fill='#FFD700' />
                <rect x='49' y='0' width='2' height='5' fill='#FFD700' />
                {/* Windows */}
                <rect
                  x='43'
                  y='10'
                  width='3'
                  height='3'
                  rx='0.5'
                  fill='white'
                  opacity='0.4'
                />
                <rect
                  x='54'
                  y='10'
                  width='3'
                  height='3'
                  rx='0.5'
                  fill='white'
                  opacity='0.4'
                />
                <rect
                  x='43'
                  y='17'
                  width='3'
                  height='3'
                  rx='0.5'
                  fill='white'
                  opacity='0.4'
                />
                <rect
                  x='54'
                  y='17'
                  width='3'
                  height='3'
                  rx='0.5'
                  fill='white'
                  opacity='0.4'
                />
                <rect
                  x='43'
                  y='24'
                  width='3'
                  height='3'
                  rx='0.5'
                  fill='white'
                  opacity='0.4'
                />
                <rect
                  x='54'
                  y='24'
                  width='3'
                  height='3'
                  rx='0.5'
                  fill='white'
                  opacity='0.4'
                />
                {/* Side buildings */}
                <rect
                  x='20'
                  y='16'
                  width='14'
                  height='22'
                  rx='1'
                  fill='#FFD700'
                  opacity='0.5'
                />
                <rect
                  x='66'
                  y='14'
                  width='14'
                  height='24'
                  rx='1'
                  fill='#FFD700'
                  opacity='0.5'
                />
                {/* Ground line */}
                <rect
                  x='5'
                  y='38'
                  width='90'
                  height='2'
                  rx='1'
                  fill='#FFD700'
                  opacity='0.4'
                />
              </svg>
            </Box>
            <Typography
              sx={{
                color: "#FFD700",
                fontWeight: 800,
                fontSize: 11,
                letterSpacing: 3,
                textTransform: "uppercase",
                mb: 0.5,
              }}
            >
              📍 Sede
            </Typography>
            <Typography
              sx={{
                color: "#fff",
                fontWeight: 900,
                fontSize: 26,
                fontFamily: "'Playfair Display', serif",
                lineHeight: 1,
              }}
            >
              WTC
            </Typography>
            <Typography
              sx={{
                color: "#FFD700",
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: 1,
              }}
            >
              World Trade Center
            </Typography>
            <Typography sx={{ color: "#FFB0D8", fontSize: 12 }}>
              Ciudad de México
            </Typography>
          </Box>
        </Stack>
      </MotionBox>

      {/* CTA */}
      <MotionBox
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.95, duration: 0.7 }}
        sx={{ mt: 5, zIndex: 3 }}
      >
        <Button
          component='a'
          href='https://floreciendojuntas.com/detalle-evento/1'
          target='_blank'
          rel='noopener noreferrer'
          size='large'
          sx={{
            background: "linear-gradient(90deg, #FFD700, #FFA500, #FFD700)",
            backgroundSize: "200%",
            color: "#7A0044",
            fontWeight: 900,
            fontSize: { xs: 15, md: 18 },
            borderRadius: "60px",
            px: { xs: 4, md: 7 },
            py: 2,
            letterSpacing: 2,
            textTransform: "uppercase",
            fontFamily: "'Montserrat', sans-serif",
            boxShadow:
              "0 8px 32px rgba(255,215,0,0.5), 0 0 0 4px rgba(255,215,0,0.18)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            transition: "all 0.25s ease",
            "&:hover": {
              transform: "scale(1.07)",
              boxShadow: "0 16px 48px rgba(255,215,0,0.75)",
              background: "linear-gradient(90deg, #FFA500, #FFD700, #FFA500)",
              backgroundSize: "200%",
            },
          }}
        >
          🎟️ &nbsp;¡Compra tu boleto!
        </Button>
      </MotionBox>
    </Box>
  );
}
