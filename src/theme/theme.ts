import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    // Background colors
    background: {
      default: "#0B0F14", // bg-main
      paper: "#111827", // bg-panel
    },

    // Primary brand color (accent)
    primary: {
      main: "#3B82F6",
    },

    // Grey scale
    grey: {
      100: "#E5E7EB", // text-primary
      300: "#9CA3AF", // text-secondary
      500: "#6B7280", // text-muted
      800: "#1F2937", // border-subtle
    },

    // Success / Buy
    success: {
      main: "#22C55E",
    },

    // Error / Sell
    error: {
      main: "#EF4444",
    },

    // Warning
    warning: {
      main: "#F59E0B",
    },

    text: {
      primary: "#E5E7EB",
      secondary: "#9CA3AF",
    },
  },

  typography: {
    fontFamily:
      "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontSize: 14,
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#0F172A", // bg-card
          border: "1px solid #1F2937",
          borderRadius: 8,
        },
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        title: {
          fontSize: 14,
        },
        subheader: {
          fontSize: 11,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999, // full pill shape
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          height: 40,
        },
      },
    },
  },
});

export default theme;
