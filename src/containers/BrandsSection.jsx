import { Box, Typography, Paper } from "@mui/material";
import { motion } from "framer-motion";
import MarqueeRow from "../components/MarqueeRow";

const MotionBox = motion(Box);

const BRANDS = [
  { name: "VIKTORYA", sub: "Carolina Tavera · Wapizima", accent: "#FFD700" },
  { name: "SPA Princess", sub: "Belleza & Relajación", accent: "#FF69B4" },
  { name: "Wapizima", sub: "TOKYO Nails", accent: "#FF1493" },
  { name: "Princess SPA", sub: "aurora", accent: "#FFB0D8" },
  { name: "Carolina Tavera", sub: "Wapizima Official", accent: "#FFA500" },
];

function BrandCard({ name, sub, accent }) {
  return (
    <MotionBox
      whileHover={{ scale: 1.08, y: -6 }}
      transition={{ type: "spring", stiffness: 280 }}
      sx={{ mx: 2, flexShrink: 0 }}
    >
      <Paper
        elevation={0}
        sx={{
          background: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(12px)",
          border: `1.5px solid rgba(255,215,0,0.3)`,
          borderRadius: "18px",
          px: 3.5,
          py: 2.5,
          minWidth: 190,
          textAlign: "center",
          transition: "all 0.3s",
          "&:hover": {
            borderColor: accent,
            boxShadow: `0 12px 36px ${accent}44`,
            background: `${accent}14`,
          },
        }}
      >
        <Box
          sx={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${accent}88, ${accent}33)`,
            border: `2px solid ${accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 1.5,
            fontSize: 20,
            fontWeight: 900,
            color: "#fff",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {name.charAt(0)}
        </Box>
        <Typography
          sx={{
            color: "#FFD700",
            fontWeight: 800,
            fontSize: 15,
            fontFamily: "'Playfair Display', serif",
            mb: 0.4,
          }}
        >
          {name}
        </Typography>
        <Typography sx={{ color: "#FFB0D8", fontSize: 12 }}>{sub}</Typography>
      </Paper>
    </MotionBox>
  );
}

export default function BrandsSection() {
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
            color: "#FFD700",
            fontWeight: 900,
            fontSize: { xs: 22, md: 36 },
            fontFamily: "'Playfair Display', serif",
            mb: 1,
          }}
        >
          ✨ Nuestras Marcas
        </Typography>
        <Typography sx={{ color: "#FFB0D8", fontSize: { xs: 14, md: 16 } }}>
          Las marcas que hacen posible este gran evento
        </Typography>
      </MotionBox>

      <MarqueeRow speed={35} direction='left' pauseOnHover>
        {BRANDS.map((b) => (
          <BrandCard key={b.name} {...b} />
        ))}
      </MarqueeRow>
    </Box>
  );
}
