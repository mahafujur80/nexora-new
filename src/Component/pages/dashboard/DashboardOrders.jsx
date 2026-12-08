import { useDispatch, useSelector } from "react-redux";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { updateOrderStatus } from "@/store/cartSlice";

const statusVariant = {
  Delivered: "success",
  Processing: "warning",
  Shipped: "default",
  Cancelled: "destructive",
};

const DashboardOrders = () => {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.cart.orders);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Orders ({orders.length})</CardTitle>
        <p className="text-xs text-muted-foreground">
          Orders placed from the Cart page appear here in real time.
        </p>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Update Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-mono font-semibold">
                  {order.id}
                </TableCell>
                <TableCell>
                  <p className="font-medium text-sm">{order.customerName}</p>
                  <p className="text-xs text-muted-foreground">
                    {order.customerEmail}
                  </p>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell>{order.itemsCount}</TableCell>
                <TableCell className="font-semibold">
                  ${Number(order.total).toFixed(2)}
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[order.status] || "secondary"}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Select
                    aria-label={`Order ${order.id} status`}
                    value={order.status}
                    onChange={(e) =>
                      dispatch(
                        updateOrderStatus({
                          id: order.id,
                          status: e.target.value,
                        }),
                      )
                    }
                    className="h-8 text-xs sm:w-32"
                  >
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default DashboardOrders;
