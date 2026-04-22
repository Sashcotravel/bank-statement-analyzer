import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Transaction } from "@/lib/types";

export function TransactionTable({ data }: { data: Transaction[] }) {
  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Counterparty</TableHead>
            <TableHead>Appointment</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length > 0 ? (
            data.map((t, i) => (
              <TableRow key={i}>
                <TableCell className="text-muted-foreground whitespace-nowrap">
                  {t.date}
                </TableCell>
                <TableCell className="font-medium">{t.counterparty}</TableCell>
                <TableCell className="text-muted-foreground">
                  {t.description}
                </TableCell>
                <TableCell
                  className={`text-right font-medium whitespace-nowrap ${t.amount > 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {t.amount > 0 ? "+" : ""} {t.amount.toFixed(2)}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={4}
                className="h-24 text-center text-muted-foreground"
              >
                No transactions found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Card>
  );
}
