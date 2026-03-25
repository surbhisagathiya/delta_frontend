import {
  Card,
  CardContent,
  CardHeader,
  Divider,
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
}

const OpenOrders = ({ orders = [] }: OpenOrdersProps) => {
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      
      {/* Header */}
      <CardHeader title="OPEN ORDERS" />

      <Divider sx={{ borderColor: "grey.800" }} />

      {/* Table */}
      <CardContent sx={{ pt: 2, flex: 1 }}>
        <TableContainer sx={{ backgroundColor: "#0F172A" }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Side</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Size</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders?.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    sx={{ textAlign: "center", color: "grey.300" }}
                  >
                    Waiting for data...
                  </TableCell>
                </TableRow>
              ) : (
                orders?.map((order: any) => (
                  <TableRow key={order.id} hover>
                    <TableCell sx={{ color: "grey.100" }}>
                      {order.id}
                    </TableCell>

                    <TableCell
                      sx={{
                        color:
                          order.side === "buy"
                            ? "success.main"
                            : "error.main",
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