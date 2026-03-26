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
import { useFormik } from "formik";
import { useState } from "react";
import * as Yup from "yup";

const symbols = [
  { label: "ETHUSD", value: "ETHUSD" },
  { label: "PAXGUSD", value: "PAXGUSD" },
  { label: "BTCUSD", value: "BTCUSD" },
];

const MarketPanel = () => {
  const [selectedSymbol, setSelectedSymbol] = useState("ETHUSD");

  // Formik for form handling
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      lotPercent: 10,
      stopLoss: "",
      takeProfit: "",
    },
    validationSchema: Yup.object({
      lotPercent: Yup.number()
        .required("Lot % is required")
        .min(1, "Minimum 1%")
        .max(100, "Maximum 100%"),
      stopLoss: Yup.number().optional(),
      takeProfit: Yup.number().optional(),
    }),
    onSubmit: async ({}) => {},
  });

  // Handlers for BUY/SELL buttons
  const submitOrder = async (action: "buy" | "sell") => {
    const values = formik.values;
    if (action === "buy") {
      console.log("BUY order:", {
        symbol: selectedSymbol,
        side: "buy",
        ...values,
      });
    } else {
      console.log("SELL order:", {
        symbol: selectedSymbol,
        side: "sell",
        ...values,
      });
    }

    formik.resetForm();
  };

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Card Header */}
      <CardHeader
        title="📈 MARKET PRICE"
        subheader="Place Lot or Market Orders"
        sx={{ pb: 1 }}
      />

      <Divider sx={{ borderColor: "grey.800" }} />

      {/* Card Content */}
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
            name="lotSize"
            type="number"
            size="small"
            fullWidth
            value={formik.values.lotPercent}
            onChange={formik.handleChange}
            error={
              formik.touched.lotPercent && Boolean(formik.errors.lotPercent)
            }
            helperText={formik.touched.lotPercent && formik.errors.lotPercent}
          />

          {/* Optional Stop Loss */}
          <Typography variant="body2" sx={{ color: "grey.300" }}>
            Stop Loss Price (Optional)
          </Typography>
          <TextField
            label="Stop Loss Price (Optional)"
            name="stopLoss"
            type="number"
            size="small"
            fullWidth
            value={formik.values.stopLoss}
            onChange={formik.handleChange}
          />

          {/* Optional Take Profit */}
          <Typography variant="body2" sx={{ color: "grey.300" }}>
            Take Profit Price (Optional)
          </Typography>
          <TextField
            label="Take Profit Price (Optional)"
            name="takeProfit"
            type="number"
            size="small"
            fullWidth
            value={formik.values.takeProfit}
            onChange={formik.handleChange}
          />

          {/* Action Buttons */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} pt={2}>
            <Button
              variant="contained"
              color="success"
              fullWidth
              onClick={() => submitOrder("buy")}
            >
              BUY
            </Button>

            <Button
              variant="contained"
              color="error"
              fullWidth
              onClick={() => submitOrder("sell")}
            >
              SELL
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default MarketPanel;
