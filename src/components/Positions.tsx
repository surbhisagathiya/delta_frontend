import {
  Card,
  CardContent,
  CardHeader,
  Divider,
  Typography,
  Box,
  TextField,
  Stack,
  Button,
  Grid,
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
  symbol: string; // now passed from parent
}

const Positions = ({ positions = [], symbol }: PositionsProps) => {
  const [slPrice, setSlPrice] = useState<string>("");
  const [tpPrice, setTpPrice] = useState<string>("");
  console.log("positions", positions);

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Card Header */}
      <CardHeader
        sx={{ pb: 1 }}
        title={
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid>
              <Typography variant="h6">Positions — {symbol}</Typography>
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
                <Button size="small" variant="outlined">
                  Close %
                </Button>
              </Box>
            </Grid>
          </Grid>
        }
      />

      <Divider sx={{ borderColor: "grey.800" }} />

      {/* Global Limits Row */}
      <Box sx={{ p: 2, display: "flex", flexDirection: "row", gap: 2 }}>
        <Typography sx={{ fontWeight: 500, alignContent: "center" }}>
          Global Limits:
        </Typography>

        <Stack direction="row" spacing={2}>
          {/* SL Price */}
          <TextField
            label="SL Price"
            type="number"
            size="small"
            value={slPrice}
            onChange={(e) => setSlPrice(e.target.value)}
            sx={{ maxWidth: 100 }}
          />

          {/* TP Price */}
          <TextField
            label="TP Price"
            type="number"
            size="small"
            value={tpPrice}
            onChange={(e) => setTpPrice(e.target.value)}
            sx={{ maxWidth: 100 }}
          />

          {/* Close Button */}
          <Button variant="contained" color="error">
            Close
          </Button>
        </Stack>
      </Box>

      <Divider sx={{ borderColor: "grey.800" }} />

      {/* Card Content */}
      <CardContent sx={{ pt: 2, flex: 1 }}>
        <TableContainer sx={{ backgroundColor: "#0F172A" }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Symbol</TableCell>
                <TableCell align="right">Size</TableCell>
                <TableCell align="right">Entry</TableCell>
                <TableCell align="right">UPNL</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {positions?.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    sx={{ textAlign: "center", color: "grey.300" }}
                  >
                    Waiting for data...
                  </TableCell>
                </TableRow>
              ) : (
                positions?.map((position, index) => (
                  <TableRow key={index} hover>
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
