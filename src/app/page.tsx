"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Papa from "papaparse";
import { Trash2, UploadCloud, AlertCircle } from "lucide-react";

import {FilterType, Transaction, TransactionSchema} from "@/lib/types";
import { calculateStatementStats } from "@/lib/statement";

import Loader from "@/components/ui/Loader";
import { Button } from "@/components/ui/button";
import { SummaryCards } from "@/components/analyzer/summary-cards";
import { Filters } from "@/components/analyzer/filters";
import { TransactionTable } from "@/components/analyzer/transaction-table";
import { TopExpenses } from "@/components/analyzer/top-expenses";

export default function BankAnalyzerPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [skippedRows, setSkippedRows] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<FilterType>("All");
  const [isMounted, setIsMounted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);

    const loadSavedData = async () => {
      const savedData = localStorage.getItem("bank-transactions");
      if (savedData) {
        try {
          setTransactions(JSON.parse(savedData));
        } catch (error) {
          console.error("Помилка при читанні з localStorage", error);
        }
      }
    };

    loadSavedData();
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const validData: Transaction[] = [];
        let errorsCount = 0;

        results.data.forEach((row) => {
          const parsed = TransactionSchema.safeParse(row);
          if (parsed.success) {
            validData.push(parsed.data);
          } else {
            errorsCount++;
          }
        });

        setTransactions(validData);
        localStorage.setItem("bank-transactions", JSON.stringify(validData));
        setSkippedRows(errorsCount);

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      },
    });
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const filteredData = useMemo(() => {
    return transactions.filter((t) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        t.counterparty.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      const matchesFilter =
        filterType === "All"
          ? true
          : filterType === "Income"
            ? t.amount > 0
            : t.amount < 0;
      return matchesSearch && matchesFilter;
    });
  }, [transactions, searchQuery, filterType]);

  const stats = useMemo(
    () => calculateStatementStats(transactions),
    [transactions],
  );

  const handleClearData = () => {
    setTransactions([]);
    setSkippedRows(0);
    setSearchQuery("");
    setFilterType("All");
    localStorage.removeItem("bank-transactions");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {!isMounted && <Loader />}

      {isMounted && (
        <div className="max-w-7xl mx-auto p-8 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Statement analyzer
              </h1>
              <p className="text-muted-foreground mt-1">
                Download CSV file for transaction analysis
              </p>
            </div>

            <div className="flex items-center gap-3">
              {transactions.length > 0 && (
                <Button
                  variant="outline"
                  onClick={handleClearData}
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20"
                >
                  <Trash2 className="mr-2 h-4 w-4" /> Delete
                </Button>
              )}
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
                ref={fileInputRef}
              />
              <Button onClick={handleUploadClick}>
                <UploadCloud className="mr-2 h-4 w-4" />
                {transactions.length > 0 ? "Download another" : "Download CSV"}
              </Button>
            </div>
          </div>

          {skippedRows > 0 && (
            <div className="flex items-center gap-2 text-destructive bg-destructive/10 p-3 rounded-md border border-destructive/20">
              <AlertCircle size={18} />
              <span className="text-sm font-medium">
                {skippedRows} invalid rows skipped. Check file format
              </span>
            </div>
          )}

          {transactions.length > 0 && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <SummaryCards stats={stats} />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  <Filters
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    filterType={filterType}
                    setFilterType={setFilterType}
                  />
                  <TransactionTable data={filteredData} />
                </div>

                <div className="lg:col-span-1">
                  <TopExpenses items={stats.topCounterparties} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
