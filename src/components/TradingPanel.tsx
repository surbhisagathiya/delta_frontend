import { Grid } from "@mui/material";
import LiveTickers from "./LiveTickers";
import Positions from "./Positions";
import OpenOrders from "./OpenOrders";

const TradingPanel = () => {
  return (
    <Grid container spacing={2} sx={{ height: "100%", flexDirection: "column" }}>
      <Grid sx={{ flex: 1 }}>
        <LiveTickers />
      </Grid>

      <Grid sx={{ flex: 1 }}>
        <Positions />
      </Grid>

      <Grid sx={{ flex: 1 }}>
        <OpenOrders />
      </Grid>
    </Grid>
  );
};

export default TradingPanel;