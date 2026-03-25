import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Divider,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  Box,
  Button,
  TextField,
} from "@mui/material";

interface Ticker {
  symbol: string;
  last: number;
  changePercent: number;
  mark: number;
  bid?: number;
  ask?: number;
  leverage?: number;
}

interface LiveTickersProps {
  tickers?: Ticker[];
  bid?: number;
  ask?: number;
  leverage?: number;
  onLeverageUpdate?: (newLev: number) => void; // callback
  defaultSymbol?: string; // for highlighting
}

const LiveTickers = ({
  tickers = [],
  bid = 0,
  ask = 0,
  leverage = 15,
  onLeverageUpdate,
  defaultSymbol = "ETHUSD",
}: LiveTickersProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [levValue, setLevValue] = useState(leverage);

  const handleSave = () => {
    onLeverageUpdate?.(levValue);
    setIsEditing(false);
  };

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Card Header */}
      <CardHeader
        sx={{ pb: 1 }}
        title={
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid>
              <Typography variant="h6">📊 LIVE TICKERS</Typography>
            </Grid>
            <Grid>
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                  fontSize: 12,
                  color: "grey.300",
                }}
              >
                <Typography>BID {bid}</Typography>
                <Typography>ASK {ask}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography>LEV</Typography>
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
                      <Typography>{levValue}x Leverage</Typography>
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
            </Grid>
          </Grid>
        }
      />
      <Divider sx={{ borderColor: "grey.800" }} />

      {/* Card Content */}
      <CardContent sx={{ pt: 2, flex: 1 }}>
        <TableContainer sx={{ backgroundColor: "#0F172A" }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "grey.100" }}>Ticker</TableCell>
                <TableCell sx={{ color: "grey.100" }}>Last</TableCell>
                <TableCell sx={{ color: "grey.100" }}>Chg%</TableCell>
                <TableCell sx={{ color: "grey.100" }}>Mark</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tickers.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    sx={{ textAlign: "center", color: "grey.300" }}
                  >
                    Waiting for data...
                  </TableCell>
                </TableRow>
              ) : (
                tickers?.map((ticker, index) => (
                  <TableRow key={index} 
                   selected={ticker.symbol === defaultSymbol} 
                   hover>
                    <TableCell sx={{ color: "grey.100" }}>
                      {ticker.symbol}
                    </TableCell>
                    <TableCell sx={{ color: "grey.100" }}>
                      {ticker.last}
                    </TableCell>
                    <TableCell
                      sx={{
                        color:
                          ticker.changePercent >= 0
                            ? "success.main"
                            : "error.main",
                      }}
                    >
                      {ticker.changePercent}%
                    </TableCell>
                    <TableCell sx={{ color: "grey.100" }}>
                      {ticker.mark}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default LiveTickers;
