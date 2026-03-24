import {
  Card,
  CardContent,
  CardHeader,
  Divider,
  TextField,
  Button,
  Stack,
  MenuItem,
  Typography,
} from "@mui/material";
import { useState } from "react";

const symbols = [
  { label: "ETHUSD", value: "ETHUSD" },
  { label: "PAXGUSD", value: "PAXGUSD" },
  { label: "BTCUSD", value: "BTCUSD" },
];

const MarketPanel = () => {
  const [selectedSymbol, setSelectedSymbol] = useState("ETHUSD");
  const [lotSize, setLotSize] = useState("10");
  const [stopLoss, setStopLoss] = useState(0);
  const [takeProfit, setTakeProfit] = useState(0);

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Card Header */}
      <CardHeader
        title="📈 MARKET PRICE"
        subheader="Place Lot or Market Orders"
        sx={{ pb: 1 }}
      />

      <Divider sx={{ borderColor: "grey.800" }} />

      {/* Content */}
      <CardContent sx={{ pt: 2, flex: 1 }}>
        <Stack spacing={2}>
          {/* Symbol Dropdown */}
          <TextField
            select
            label="Symbol"
            size="small"
            fullWidth
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
          >
            {symbols.map((sym) => (
              <MenuItem key={sym.value} value={sym.value}>
                {sym.label}
              </MenuItem>
            ))}
          </TextField>

          {/* Selected Accounts Info */}
          <Typography variant="body2" sx={{ color: "grey.300" }}>
            Selected accounts: 0
          </Typography>

          {/* Lot % of Balance */}
          <TextField
            label="Lot % of Balance"
            type="number"
            size="small"
            fullWidth
            value={lotSize}
            onChange={(e) => setLotSize(e.target.value)}
          />

          {/* Optional Stop Loss */}
          <Typography variant="body2" sx={{ color: "grey.300" }}>
            Stop Loss Price (Optional)
          </Typography>
          <TextField
            type="number"
            size="small"
            fullWidth
            value={stopLoss}
            onChange={(e) => setStopLoss(Number(e.target.value))}
          />

          {/* Optional Take Profit */}
          <Typography variant="body2" sx={{ color: "grey.300" }}>
            Take Profit Price (Optional)
          </Typography>
          <TextField
            type="number"
            size="small"
            fullWidth
            value={takeProfit}
            onChange={(e) => setTakeProfit(Number(e.target.value))}
          />

          {/* Action Buttons */}
          <Stack direction="row" spacing={2}>
            <Button variant="contained" color="success" fullWidth>
              BUY
            </Button>

            <Button variant="contained" color="error" fullWidth>
              SELL
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default MarketPanel;
