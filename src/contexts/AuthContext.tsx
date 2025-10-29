import createContextHook from "@nkzw/create-context-hook";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";

export interface ScanHistory {
  id: string;
  denomination: number;
  isAuthentic: boolean;
  confidence: number;
  timestamp: number;
  imageUri: string;
  detectedFeatures: string[];
}

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [scanHistory, setScanHistory] = useState<ScanHistory[]>([]);

  const historyQuery = useQuery({
    queryKey: ["scanHistory"],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem("scanHistory");
      return stored ? JSON.parse(stored) : [];
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (history: ScanHistory[]) => {
      await AsyncStorage.setItem("scanHistory", JSON.stringify(history));
      return history;
    },
  });

  const { mutate: saveToStorage } = saveMutation;

  useEffect(() => {
    if (historyQuery.data) {
      setScanHistory(historyQuery.data);
    }
  }, [historyQuery.data]);

  const addScanResult = useCallback(
    (result: Omit<ScanHistory, "id" | "timestamp">) => {
      const newScan: ScanHistory = {
        ...result,
        id: Date.now().toString(),
        timestamp: Date.now(),
      };
      setScanHistory((current) => {
        const updated = [newScan, ...current].slice(0, 50);
        saveToStorage(updated);
        return updated;
      });
    },
    [saveToStorage]
  );

  const clearHistory = useCallback(() => {
    setScanHistory([]);
    saveToStorage([]);
  }, [saveToStorage]);

  return useMemo(
    () => ({
      scanHistory,
      addScanResult,
      clearHistory,
      isLoading: historyQuery.isLoading,
    }),
    [scanHistory, addScanResult, clearHistory, historyQuery.isLoading]
  );
});
