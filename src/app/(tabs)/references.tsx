import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Modal,
  TextInput,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Plus,
  Upload,
  Camera,
  Trash2,
  Edit3,
  X,
  Check,
  Database,
} from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";
import { useReferences } from "@/contexts/ReferencesContext";

interface AddReferenceModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (reference: {
    denomination: number;
    imageUri: string;
    imageBase64: string;
    notes: string;
  }) => void;
}

function AddReferenceModal({ visible, onClose, onAdd }: AddReferenceModalProps) {
  const [denomination, setDenomination] = useState<string>("");
  const [imageUri, setImageUri] = useState<string>("");
  const [imageBase64, setImageBase64] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const denominations = [5, 10, 20, 50, 100, 200, 500, 1000];

  const resetForm = () => {
    setDenomination("");
    setImageUri("");
    setImageBase64("");
    setNotes("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const pickImage = async (useCamera: boolean = false) => {
    setIsLoading(true);
    try {
      const result = useCamera
        ? await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
            base64: true,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
            base64: true,
          });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        setImageUri(asset.uri);
        setImageBase64(asset.base64 || "");
      }
    } catch (error) {
      console.error("Error picking image:", error);
      Alert.alert("Error", "Failed to select image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = () => {
    if (!denomination || !imageUri || !imageBase64) {
      Alert.alert("Error", "Please select a denomination and add an image.");
      return;
    }

    onAdd({
      denomination: parseInt(denomination),
      imageUri,
      imageBase64,
      notes,
    });

    resetForm();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={handleClose}>
            <X color="#666" size={24} />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Add Reference Note</Text>
          <TouchableOpacity onPress={handleAdd} disabled={!denomination || !imageUri}>
            <Check
              color={denomination && imageUri ? "#008751" : "#ccc"}
              size={24}
            />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalContent}>
          {/* Denomination Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Denomination</Text>
            <View style={styles.denominationGrid}>
              {denominations.map((denom) => (
                <TouchableOpacity
                  key={denom}
                  style={[
                    styles.denominationButton,
                    denomination === denom.toString() && styles.denominationButtonActive,
                  ]}
                  onPress={() => setDenomination(denom.toString())}
                >
                  <Text
                    style={[
                      styles.denominationText,
                      denomination === denom.toString() && styles.denominationTextActive,
                    ]}
                  >
                    ₦{denom}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Image Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reference Image</Text>
            {imageUri ? (
              <View style={styles.imagePreviewContainer}>
                <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={() => {
                    setImageUri("");
                    setImageBase64("");
                  }}
                >
                  <X color="#fff" size={16} />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.imagePickerContainer}>
                <TouchableOpacity
                  style={styles.imagePickerButton}
                  onPress={() => pickImage(true)}
                  disabled={isLoading}
                >
                  <Camera color="#008751" size={24} />
                  <Text style={styles.imagePickerText}>Take Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.imagePickerButton}
                  onPress={() => pickImage(false)}
                  disabled={isLoading}
                >
                  <Upload color="#008751" size={24} />
                  <Text style={styles.imagePickerText}>Choose from Gallery</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Notes */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes (Optional)</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Add notes about security features, condition, etc."
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

export default function ReferencesScreen() {
  const insets = useSafeAreaInsets();
  const { references, addReference, removeReference, isLoading } = useReferences();
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAddReference = (referenceData: {
    denomination: number;
    imageUri: string;
    imageBase64: string;
    notes: string;
  }) => {
    addReference(referenceData);
  };

  const handleRemoveReference = (id: string) => {
    Alert.alert(
      "Remove Reference",
      "Are you sure you want to remove this reference note?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => removeReference(id),
        },
      ]
    );
  };

  const groupedReferences = references.reduce((acc, ref) => {
    const denom = ref.denomination.toString();
    if (!acc[denom]) acc[denom] = [];
    acc[denom].push(ref);
    return acc;
  }, {} as Record<string, typeof references>);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient colors={["#F8F9FA", "#E8F5E8"]} style={styles.gradient}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Database color="#008751" size={28} />
            <View style={styles.headerText}>
              <Text style={styles.title}>Reference Notes</Text>
              <Text style={styles.subtitle}>
                Manage authentic Naira notes for comparison
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowAddModal(true)}
          >
            <Plus color="#fff" size={20} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {Object.keys(groupedReferences).length === 0 ? (
            <View style={styles.emptyState}>
              <Database color="#ccc" size={64} />
              <Text style={styles.emptyTitle}>No Reference Notes</Text>
              <Text style={styles.emptyText}>
                Add authentic Naira notes to improve verification accuracy
              </Text>
              <TouchableOpacity
                style={styles.emptyButton}
                onPress={() => setShowAddModal(true)}
              >
                <Plus color="#008751" size={20} />
                <Text style={styles.emptyButtonText}>Add First Reference</Text>
              </TouchableOpacity>
            </View>
          ) : (
            Object.entries(groupedReferences)
              .sort(([a], [b]) => parseInt(b) - parseInt(a))
              .map(([denomination, refs]) => (
                <View key={denomination} style={styles.denominationSection}>
                  <Text style={styles.denominationTitle}>₦{denomination} Notes</Text>
                  <View style={styles.referencesGrid}>
                    {(refs as typeof references).map((reference) => (
                      <View key={reference.id} style={styles.referenceCard}>
                        <Image
                          source={{ uri: reference.imageUri }}
                          style={styles.referenceImage}
                        />
                        <View style={styles.referenceOverlay}>
                          <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => handleRemoveReference(reference.id)}
                          >
                            <Trash2 color="#fff" size={16} />
                          </TouchableOpacity>
                        </View>
                        {reference.notes && (
                          <View style={styles.referenceNotes}>
                            <Text style={styles.referenceNotesText} numberOfLines={2}>
                              {reference.notes}
                            </Text>
                          </View>
                        )}
                        <View style={styles.referenceFooter}>
                          <Text style={styles.referenceDate}>
                            {new Date(reference.timestamp).toLocaleDateString()}
                          </Text>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              ))
          )}
        </ScrollView>

        <AddReferenceModal
          visible={showAddModal}
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddReference}
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  headerText: {
    marginLeft: 12,
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A1A",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  addButton: {
    backgroundColor: "#008751",
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1A1A1A",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32,
  },
  emptyButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#008751",
  },
  emptyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#008751",
    marginLeft: 8,
  },
  denominationSection: {
    marginBottom: 32,
  },
  denominationTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 16,
  },
  referencesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  referenceCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  referenceImage: {
    width: "100%",
    height: 120,
    backgroundColor: "#f0f0f0",
  },
  referenceOverlay: {
    position: "absolute",
    top: 8,
    right: 8,
  },
  removeButton: {
    backgroundColor: "rgba(255, 68, 68, 0.9)",
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  referenceNotes: {
    padding: 8,
  },
  referenceNotesText: {
    fontSize: 12,
    color: "#666",
    lineHeight: 16,
  },
  referenceFooter: {
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  referenceDate: {
    fontSize: 12,
    color: "#999",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 12,
  },
  denominationGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  denominationButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    backgroundColor: "#fff",
  },
  denominationButtonActive: {
    borderColor: "#008751",
    backgroundColor: "#E8F5E8",
  },
  denominationText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  denominationTextActive: {
    color: "#008751",
  },
  imagePickerContainer: {
    flexDirection: "row",
    gap: 12,
  },
  imagePickerButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderStyle: "dashed",
    backgroundColor: "#f8f9fa",
  },
  imagePickerText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#008751",
    marginTop: 8,
  },
  imagePreviewContainer: {
    position: "relative",
    alignSelf: "flex-start",
  },
  imagePreview: {
    width: 200,
    height: 120,
    borderRadius: 12,
    backgroundColor: "#f0f0f0",
  },
  removeImageButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255, 68, 68, 0.9)",
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  notesInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#1A1A1A",
    backgroundColor: "#fff",
    minHeight: 100,
  },
});