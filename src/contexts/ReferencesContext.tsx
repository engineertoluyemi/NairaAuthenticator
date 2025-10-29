import createContextHook from "@nkzw/create-context-hook";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";

export interface ReferenceNote {
  id: string;
  denomination: number;
  imageUri: string;
  imageBase64: string;
  notes: string;
  timestamp: number;
}

export const [ReferencesProvider, useReferences] = createContextHook(() => {
  const [references, setReferences] = useState<ReferenceNote[]>([]);

  const referencesQuery = useQuery({
    queryKey: ["references"],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem("references");
      return stored ? JSON.parse(stored) : [];
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (references: ReferenceNote[]) => {
      await AsyncStorage.setItem("references", JSON.stringify(references));
      return references;
    },
  });

  const { mutate: saveToStorage } = saveMutation;

  useEffect(() => {
    if (referencesQuery.data) {
      setReferences(referencesQuery.data);
    }
  }, [referencesQuery.data]);

  const addReference = useCallback(
    (referenceData: {
      denomination: number;
      imageUri: string;
      imageBase64: string;
      notes: string;
    }) => {
      const newReference: ReferenceNote = {
        ...referenceData,
        id: Date.now().toString(),
        timestamp: Date.now(),
      };
      setReferences((current) => {
        const updated = [newReference, ...current];
        saveToStorage(updated);
        return updated;
      });
    },
    [saveToStorage]
  );

  const removeReference = useCallback(
    (id: string) => {
      setReferences((current) => {
        const updated = current.filter((ref) => ref.id !== id);
        saveToStorage(updated);
        return updated;
      });
    },
    [saveToStorage]
  );

  const getReferencesByDenomination = useCallback(
    (denomination: number) => {
      return references.filter((ref) => ref.denomination === denomination);
    },
    [references]
  );

  return useMemo(
    () => ({
      references,
      addReference,
      removeReference,
      getReferencesByDenomination,
      isLoading: referencesQuery.isLoading,
    }),
    [
      references,
      addReference,
      removeReference,
      getReferencesByDenomination,
      referencesQuery.isLoading,
    ]
  );
});
