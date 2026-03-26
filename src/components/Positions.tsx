import {
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Stack,
  Button,
  Select,
  MenuItem,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { useState } from "react";

interface PositionsProps {
  positions?: any[];
  symbol: string;
  symbolsList?: string[]; // optional list of symbols for dropdown
}

const Positions = ({
  positions = [],
  // symbol,
  symbolsList = [],
}: PositionsProps) => {
  const [slPrice, setSlPrice] = useState<string>("");
  const [tpPrice, setTpPrice] = useState<string>("");
  const [selectedSymbol, setSelectedSymbol] = useState<string>("");

  // useEffect(() => {
  //   setSelectedSymbol(symbol);
  // }, [symbol]);

  const applyToAll = () => {
    console.log("Apply SL:", slPrice, "TP:", tpPrice, "to all positions");
    // TODO: implement apply logic
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
      }}
    >
      {/* Global Limits Row */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          alignItems: { xs: "flex-start", sm: "center" },
          flexWrap: "wrap",
          backgroundColor: "#1E293B", // subtle background for limits
          borderRadius: 1,
        }}
      >
        <Typography sx={{ fontWeight: 600 }}>Global Limits:</Typography>

        <Stack
          direction="row"
          spacing={1}
          sx={{ flexWrap: "wrap", gap: 1, alignItems: "center" }}
        >
          <Select
            size="small"
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            sx={{ minWidth: 120 }}
            displayEmpty
            renderValue={(selected) =>
              selected === "" ? <em>Select Symbol</em> : selected
            }
          >
            {symbolsList.map((sym, idx) => (
              <MenuItem key={idx} value={sym}>
                {sym}
              </MenuItem>
            ))}
          </Select>

          <TextField
            label="SL Price"
            type="number"
            size="small"
            value={slPrice}
            onChange={(e) => setSlPrice(e.target.value)}
            sx={{ width: 100 }}
          />
          <TextField
            label="TP Price"
            type="number"
            size="small"
            value={tpPrice}
            onChange={(e) => setTpPrice(e.target.value)}
            sx={{ width: 100 }}
          />

          <Button variant="outlined" onClick={applyToAll} size="small">
            Apply to All
          </Button>
        </Stack>
      </Box>

      {/* Positions Table */}
      <CardContent
        sx={{ flex: 1, p: 0, "&:last-child": { pb: 0 }, overflowX: "auto" }}
      >
        <TableContainer sx={{ backgroundColor: "#0F172A" }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "grey.100" }}>Symbol</TableCell>
                <TableCell align="right" sx={{ color: "grey.100" }}>
                  Size
                </TableCell>
                <TableCell align="right" sx={{ color: "grey.100" }}>
                  Entry
                </TableCell>
                <TableCell align="right" sx={{ color: "grey.100" }}>
                  UPNL
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {positions.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    sx={{ textAlign: "center", color: "grey.500" }}
                  >
                    Waiting for data...
                  </TableCell>
                </TableRow>
              ) : (
                positions.map((position, idx) => (
                  <TableRow key={idx} hover>
                    <TableCell sx={{ color: "grey.100" }}>
                      {position.symbol}
                    </TableCell>
                    <TableCell sx={{ color: "grey.100" }}>
                      {position.size}
                    </TableCell>
                    <TableCell
                      sx={{
                        color:
                          position.entryPrice >= 0
                            ? "success.main"
                            : "error.main",
                      }}
                    >
                      {position.entryPrice}
                    </TableCell>
                    <TableCell sx={{ color: "grey.100" }}>
                      {position.upnl}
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

export default Positions;
