import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {FilterType} from "@/lib/types";

interface FiltersProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  filterType: FilterType;
  setFilterType: (val: FilterType) => void;
}

export function Filters({
  searchQuery,
  setSearchQuery,
  filterType,
  setFilterType,
}: FiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between bg-card p-4 rounded-xl border shadow-sm">
      <Input
        placeholder="Search (counterparty/destination)..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="max-w-md"
      />

      <Select
        onValueChange={(val: FilterType) => setFilterType(val)}
        value={filterType}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Transaction filter" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All</SelectItem>
          <SelectItem value="Income">Income</SelectItem>
          <SelectItem value="Expense">Expense</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
