import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TopExpense {
  name: string;
  amount: number;
}

export function TopExpenses({ items }: { items: TopExpense[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Top 5 expenses</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((c, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                {i + 1}
              </div>
              <span className="font-medium text-sm truncate" title={c.name}>
                {c.name}
              </span>
            </div>
            <span className="font-semibold text-sm text-red-600 whitespace-nowrap ml-2">
              - {c.amount.toFixed(2)}
            </span>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No costs
          </p>
        )}
      </CardContent>
    </Card>
  );
}
