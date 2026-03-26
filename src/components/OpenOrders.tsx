import {
  Card,
  CardContent,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableBody,
  Button,
} from "@mui/material";

interface OpenOrdersProps {
  orders?: any[];
  onCancelOrder?: (orderId: string) => void;
}

const OpenOrders = ({ orders = [], onCancelOrder }: OpenOrdersProps) => {
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Table */}
      <CardContent
        sx={{
          flex: 1,
          p: 0,
          "&:last-child": { pb: 0 },
          overflowX: "auto",
          overflowY: "auto",
        }}
      >
        <TableContainer sx={{ backgroundColor: "#0F172A" }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "grey.100" }}>ID</TableCell>
                <TableCell sx={{ color: "grey.100" }}>Side</TableCell>
                <TableCell sx={{ color: "grey.100" }}>Price</TableCell>
                <TableCell sx={{ color: "grey.100" }}>Size</TableCell>
                <TableCell align="right" sx={{ color: "grey.100" }}>
                  Action
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    sx={{ textAlign: "center", color: "grey.500" }}
                  >
                    Waiting for data...
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((order: any) => (
                  <TableRow key={order.id} hover>
                    <TableCell sx={{ color: "grey.100" }}>{order.id}</TableCell>

                    <TableCell
                      sx={{
                        color:
                          order.side === "buy" ? "success.main" : "error.main",
                        textTransform: "capitalize",
                      }}
                    >
                      {order.side}
                    </TableCell>

                    <TableCell sx={{ color: "grey.100" }}>
                      {order.price}
                    </TableCell>
                    <TableCell sx={{ color: "grey.100" }}>
                      {order.size}
                    </TableCell>

                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        onClick={() => onCancelOrder?.(order.id)}
                      >
                        Cancel
                      </Button>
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

export default OpenOrders;
