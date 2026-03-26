import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useState, useMemo } from "react";

interface Ticker {
  symbol: string;
  last: number;
  changePercent: number;
  mark: number;
  bid?: number;
  ask?: number;
}

interface LiveTickersProps {
  tickers?: Ticker[];
  setCurrentBid?: (bid: number) => void;
  setCurrentAsk?: (ask: number) => void;
  selectedticker?: Ticker | null;
}

const LiveTickers = ({
  tickers = [],
  setCurrentAsk,
  setCurrentBid,
}: LiveTickersProps) => {
  const [selectedSymbol, setSelectedSymbol] = useState("ETHUSD");

  const rows = useMemo(
    () =>
      tickers.map((ticker) => (
        <TableRow
          key={ticker.symbol}
          hover
          selected={ticker.symbol === selectedSymbol}
          onClick={() => setSelectedSymbol(ticker.symbol)}
          onMouseEnter={() => {
            if (ticker.bid) setCurrentBid?.(ticker.bid);
            if (ticker.ask) setCurrentAsk?.(ticker.ask);
          }}
          onMouseLeave={() => {
            const selectedTicker = tickers.find(
              (t) => t.symbol === selectedSymbol,
            );
            if (selectedTicker) {
              if (selectedTicker.bid) setCurrentBid?.(selectedTicker.bid);
              if (selectedTicker.ask) setCurrentAsk?.(selectedTicker.ask);
            }
          }}
          sx={{
            cursor: "pointer",
            transition: "all 0.2s",
            "&:hover": { backgroundColor: "rgba(255,255,255,0.05)" },
          }}
        >
          <TableCell sx={{ color: "grey.100", fontWeight: 500 }}>
            {ticker.symbol}
          </TableCell>
          <TableCell sx={{ color: "grey.100" }}>{ticker.last}</TableCell>
          <TableCell
            sx={{
              color: ticker.changePercent >= 0 ? "success.main" : "error.main",
              fontWeight: 500,
            }}
          >
            {ticker.changePercent}%
          </TableCell>
          <TableCell sx={{ color: "grey.100" }}>{ticker.mark}</TableCell>
        </TableRow>
      )),
    [tickers, selectedSymbol, setCurrentBid, setCurrentAsk],
  );

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
      }}
    >
      {/* Table */}
      <CardContent
        sx={{ flex: 1, p: 0, "&:last-child": { pb: 0 }, overflowX: "auto" }}
      >
        <TableContainer>
          <Table size="small" stickyHeader>
            <TableHead sx={{ backgroundColor: "#0F172A" }}>
              <TableRow>
                <TableCell sx={{ color: "grey.100", fontWeight: 600 }}>
                  Ticker
                </TableCell>
                <TableCell sx={{ color: "grey.100", fontWeight: 600 }}>
                  Last
                </TableCell>
                <TableCell sx={{ color: "grey.100", fontWeight: 600 }}>
                  Chg%
                </TableCell>
                <TableCell sx={{ color: "grey.100", fontWeight: 600 }}>
                  Mark
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tickers.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    sx={{ textAlign: "center", color: "grey.400" }}
                  >
                    Waiting for data...
                  </TableCell>
                </TableRow>
              ) : (
                rows
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default LiveTickers;
