import { Box, Typography, Paper } from "@mui/material";
import { motion } from "framer-motion";
import MarqueeRow from "../components/MarqueeRow";
import LogoWapizima from "../assets/LogoWapizima.png";
import LogoAurora from "../assets/LogoAurora.png";
import LogoCarolina from "../assets/LogoCarolina.png";
import LogoPrincess from "../assets/LogoPrincess.png";
import LogoViktoria from "../assets/LogoViktoria.png";
import LogoPrincessSpa from "../assets/LogoPrincessSpa.png";
import LogoSpaWapizima from "../assets/LogoSpaWapizima.png";
import LogoTokyo from "../assets/LogoTokyo.png";
const MotionBox = motion(Box);

const BRANDS = [
  {
    name: "VIKTORYA",
    sub: "Carolina Tavera · Wapizima",
    accent: "#FFD700",
    image: LogoViktoria,
  },
  {
    name: "Princess",
    sub: "Belleza & Relajación",
    accent: "#FF69B4",
    image: LogoPrincess,
  },
  {
    name: "Wapizima",
    sub: "TOKYO Nails",
    accent: "#FF1493",
    image: LogoWapizima,
  },
  {
    name: "Princess SPA",
    sub: "aurora",
    accent: "#FFB0D8",
    image: LogoPrincessSpa,
  },
  {
    name: "Carolina Tavera",
    sub: "Wapizima Official",
    accent: "#FFA500",
    image: LogoCarolina,
  },
  {
    name: "Aurora",
    sub: "Wapizima Official",
    accent: "#FFA500",
    image: LogoAurora,
  },
  {
    name: "Spa Wapizima",
    sub: "Wapizima Official",
    accent: "#FFA500",
    image: LogoSpaWapizima,
  },
  {
    name: "Tokyo",
    sub: "Wapizima Official",
    accent: "#FFA500",
    image: LogoTokyo,
  },
];

function BrandCard({ name, sub, accent, image }) {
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
        <img src={image} width={400} height='auto' />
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
