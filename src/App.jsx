import {
  createTheme,
  ThemeProvider,
  CssBaseline,
  Box,
  Divider,
} from "@mui/material";
import Confetti from "./containers/Confetti";
import HeroSection from "./containers/HeroSection";
import CountdownSection from "./containers/CountdownSection";
import ActivitiesSection from "./containers/ActivitiesSection";
import VenueSection from "./containers/VenueSection";
import BrandsSection from "./containers/BrandsSection";
import CTASection from "./containers/CTASection";
import Footer from "./containers/Footer";

// ─── MUI Theme ──────────────────────────────────────────────────────────────
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#FFD700" },
    secondary: { main: "#FF1493" },
    background: { default: "#C2006B", paper: "rgba(255,255,255,0.07)" },
  },
  typography: {
    fontFamily: "'Montserrat', 'Playfair Display', sans-serif",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Montserrat:wght@400;600;700;900&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          background: linear-gradient(160deg, #9A0050 0%, #C2006B 25%, #E8007A 55%, #C2006B 80%, #9A0050 100%);
          background-attachment: fixed;
          min-height: 100vh;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #9A0050; }
        ::-webkit-scrollbar-thumb { background: #FFD700; border-radius: 3px; }
      `,
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
  },
});

// ─── Divider helper ─────────────────────────────────────────────────────────
function GoldDivider({ thick = false }) {
  return (
    <Box
      sx={{
        height: thick ? 4 : 1.5,
        background: thick
          ? "linear-gradient(90deg, transparent, #FFD700, #FF1493, #FFD700, transparent)"
          : "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
        mx: { xs: 3, md: 8 },
      }}
    />
  );
}

// ─── App ────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Radial ambient glow overlay */}
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(255,215,0,0.1) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Confetti count={100} />

      <Box sx={{ position: "relative", zIndex: 1 }}>
        <HeroSection />
        <GoldDivider thick />
        <CountdownSection />
        <GoldDivider />
        <ActivitiesSection />
        <GoldDivider thick />
        <VenueSection />
        <GoldDivider />
        <BrandsSection />
        <GoldDivider thick />
        <CTASection />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}
