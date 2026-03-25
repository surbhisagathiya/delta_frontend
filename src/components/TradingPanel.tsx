import { Grid, Box, TextField, MenuItem } from "@mui/material";
import LiveTickers from "./LiveTickers";
import Positions from "./Positions";
import OpenOrders from "./OpenOrders";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchOpenOrders,
  fetchPositions,
  fetchTicker,
} from "../reducer/deltaSlice";
import { updateLeverageData } from "../reducer/settingsSlice";
import { useToast } from "../context/ToastContext";

const symbols = [
  { label: "ETHUSD", value: "ETHUSD" },
  { label: "BTCUSD", value: "BTCUSD" },
  { label: "PAXGUSD", value: "PAXGUSD" },
];

const TradingPanel = () => {
  const dispatch = useDispatch<any>();
  const { toast } = useToast();
  const [selectedSymbol, setSelectedSymbol] = useState("ETHUSD"); // default
  const [selectedticker, setSelectedTicker] = useState<any>(null);

  const { ticker, positions, openOrders } = useSelector(
    (state: any) => state.delta,
  );

  useEffect(() => {
    const fetchData = () => {
      dispatch(fetchTicker(selectedSymbol));
    };

    fetchData(); // initial load
    const interval = setInterval(fetchData, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, [dispatch, selectedSymbol]);

  useEffect(() => {
    if (selectedticker?.product_id) {
      dispatch(fetchPositions(selectedSymbol));
      dispatch(fetchOpenOrders(selectedSymbol));
    }
  }, [dispatch, selectedticker]);

  useEffect(() => {
    if (ticker) {
      const found = ticker?.find((t: any) => t.symbol === selectedSymbol);
      setSelectedTicker(found || null);
    }
  }, [ticker, selectedSymbol]);

  // update leverage
  const onLeverageUpdate = async (newLev: number) => {
    try {
      const result = await dispatch(updateLeverageData(newLev)).unwrap();
      toast(result.message, "success");
    } catch (err) {
      console.error("Failed to update leverage:", err);
    }
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{ height: "100%", flexDirection: "column" }}
    >
      {/* Symbol Selector */}
      <Box sx={{ mb: 2 }}>
        <TextField
          select
          label="Select Symbol"
          value={selectedSymbol}
          onChange={(e) => setSelectedSymbol(e.target.value)}
          size="small"
          sx={{ minWidth: 150 }}
        >
          {symbols.map((sym) => (
            <MenuItem key={sym.value} value={sym.value}>
              {sym.label}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Live Tickers */}
      <Grid sx={{ flex: 1 }}>
        <LiveTickers
          tickers={ticker || []}
          onLeverageUpdate={onLeverageUpdate}
          selectedticker={selectedticker}
        />
      </Grid>

      {/* Positions */}
      <Grid sx={{ flex: 1 }}>
        <Positions positions={positions || []} symbol={selectedSymbol} />
      </Grid>

      {/* Open Orders */}
      <Grid sx={{ flex: 1 }}>
        <OpenOrders orders={openOrders || []} />
      </Grid>
    </Grid>
  );
};

export default TradingPanel;
