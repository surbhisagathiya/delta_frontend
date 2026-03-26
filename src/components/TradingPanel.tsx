import { Grid, Paper, Box, Typography, Button, TextField } from "@mui/material";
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
import {
  fetchLeverageData,
  updateLeverageData,
} from "../reducer/settingsSlice";
import { useToast } from "../context/ToastContext";

const TradingPanel = () => {
  const dispatch = useDispatch<any>();
  const { toast } = useToast();
  const [selectedSymbol, setSelectedSymbol] = useState("ETHUSD");
  const [selectedTicker, setSelectedTicker] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [levValue, setLevValue] = useState(0);
  const [currentBid, setCurrentBid] = useState(0);
  const [currentAsk, setCurrentAsk] = useState(0);

  const { ticker, positions, openOrders } = useSelector(
    (state: any) => state.delta,
  );
  const { data: leverageData } = useSelector((state: any) => state.settings);

  // Load leverage data
  useEffect(() => {
    dispatch(fetchLeverageData());
  }, [dispatch]);

  useEffect(() => {
    if (leverageData?.leverage) setLevValue(leverageData.leverage);
  }, [leverageData]);

  // Update current bid/ask
  useEffect(() => {
    if (selectedTicker) {
      setCurrentBid(Number(selectedTicker.bid));
      setCurrentAsk(Number(selectedTicker.ask));
    }
  }, [selectedTicker]);

  // Fetch ticker every 5s
  useEffect(() => {
    const fetchData = () => {
      dispatch(fetchTicker(selectedSymbol));
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [dispatch, selectedSymbol]);

  // Fetch positions & open orders when ticker changes
  useEffect(() => {
    if (selectedTicker?.product_id) {
      dispatch(fetchPositions(selectedSymbol));
      dispatch(fetchOpenOrders(selectedSymbol));
    }
  }, [dispatch, selectedTicker]);

  // Set selected ticker
  useEffect(() => {
    if (ticker) {
      const found = ticker.find((t: any) => t.symbol === selectedSymbol);
      setSelectedTicker(found || null);
    }
  }, [ticker, selectedSymbol]);

  // Update leverage
  const onLeverageUpdate = async (newLev: number) => {
    try {
      const result = await dispatch(updateLeverageData(newLev)).unwrap();
      toast(result.message, "success");
    } catch (err) {
      console.error("Failed to update leverage:", err);
    }
  };

  const handleSave = () => {
    onLeverageUpdate(levValue);
    setIsEditing(false);
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{ height: "100%", flexDirection: { xs: "column", md: "row" }, p: 1 }}
    >
      {/* Live Tickers */}
      <Grid sx={{ xs: 12, sm: 4, width: "100%" }}>
        <Paper
          sx={{
            height: { xs: "auto", md: "100%" },
            p: 2,
            display: "flex",
            flexDirection: "column",
          }}
          elevation={2}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" mb={1}>
              Live Tickers
            </Typography>

            {/* BID / ASK / Leverage */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                alignItems: "center",
                mb: 2,
                fontSize: 12,
                flexWrap: "wrap",
              }}
            >
              <Typography>BID: {currentBid}</Typography>
              <Typography>ASK: {currentAsk}</Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography>LEV:</Typography>
                {isEditing ? (
                  <>
                    <TextField
                      size="small"
                      type="number"
                      value={levValue}
                      onChange={(e) => setLevValue(Number(e.target.value))}
                      sx={{ width: 60 }}
                    />
                    <Button
                      size="small"
                      variant="contained"
                      onClick={handleSave}
                    >
                      Save
                    </Button>
                  </>
                ) : (
                  <>
                    <Typography>{levValue}x</Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => setIsEditing(true)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </Box>
            </Box>
          </Box>
          <Box sx={{ flex: 1, overflowY: "auto" }}>
            <LiveTickers
              tickers={ticker || []}
              selectedticker={selectedTicker}
              setCurrentBid={setCurrentBid}
              setCurrentAsk={setCurrentAsk}
            />
          </Box>
        </Paper>
      </Grid>

      {/* Positions */}
      <Grid sx={{ xs: 12, sm: 4, width: "100%" }}>
        <Paper
          elevation={2}
          sx={{
            height: { xs: "auto", md: "100%" },
            p: 2,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 1,
              flexWrap: "wrap",
            }}
          >
            <Typography variant="h6">Positions</Typography>
            <Button size="small" variant="outlined">
              Close %
            </Button>
          </Box>
          <Box sx={{ flex: 1, overflowY: "auto", minHeight: 200 }}>
            <Positions positions={positions || []} symbol={selectedSymbol} />
          </Box>
        </Paper>
      </Grid>


      {/* Open Orders */}
      <Grid sx={{ xs: 12, sm: 4, width: "100%" }}>
        <Paper
          sx={{
            height: { xs: "auto", md: "100%" },
            p: 2,
            display: "flex",
            flexDirection: "column",
          }}
          elevation={2}
        >
          <Typography variant="h6" mb={1}>
            Open Orders
          </Typography>
          <Box sx={{ flex: 1, overflowY: "auto" }}>
            <OpenOrders orders={openOrders || []} />
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default TradingPanel;
