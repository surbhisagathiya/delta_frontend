import { Grid, Box } from "@mui/material";
import AccountsPanel from "../components/AccountsPanel";
import TradingPanel from "../components/TradingPanel";
import MarketPanel from "../components/MarketPanel";
import Header from "./Header";

const DashboardLayout = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        bgcolor: "background.default",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <Header />

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          p: 2,
          overflow: "hidden",
        }}
      >
        <Grid container spacing={2} sx={{ height: "100%" }}>
          <Grid size={3} sx={{ height: "100%", overflow: "auto" }}>
            <AccountsPanel />
          </Grid>
          <Grid size={6}>
            <TradingPanel />
          </Grid>
          <Grid size={3}>
            <MarketPanel />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
