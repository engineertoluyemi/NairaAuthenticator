import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { 
  CheckCircle, 
  AlertTriangle, 
  Camera, 
  Home, 
  Share,
  Eye,
  Shield,
  Database
} from "lucide-react-native";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { SECURITY_FEATURES, DENOMINATION_COLORS } from "@/constants/naira";

const { width } = Dimensions.get("window");

export default function ResultsScreen() {
  const {
    imageUri,
    denomination,
    isAuthentic,
    confidence,
    detectedFeatures,
    concerns,
    analysis,
    referenceComparison,
    referenceCount,
    error,
  } = useLocalSearchParams<{
    imageUri: string;
    denomination: string;
    isAuthentic: string;
    confidence: string;
    detectedFeatures: string;
    concerns: string;
    analysis: string;
    referenceComparison?: string;
    referenceCount?: string;
    error?: string;
  }>();

  const { addScanResult } = useAuth();

  const parsedFeatures = detectedFeatures ? JSON.parse(detectedFeatures) : [];
  const parsedConcerns = concerns ? JSON.parse(concerns) : [];
  const denominationNum = parseInt(denomination || "100");
  const isAuthenticBool = isAuthentic === "true";
  const confidenceNum = parseInt(confidence || "0");

  useEffect(() => {
    if (!error && denomination && isAuthentic && confidence) {
      addScanResult({
        denomination: denominationNum,
        isAuthentic: isAuthenticBool,
        confidence: confidenceNum,
        imageUri: imageUri || "",
        detectedFeatures: parsedFeatures,
      });
    }
  }, []);

  const handleScanAnother = () => {
    router.push("/scan");
  };

  const handleGoHome = () => {
    router.push("/(tabs)");
  };

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <AlertTriangle color="#FF4444" size={64} />
          <Text style={styles.errorTitle}>Analysis Failed</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleScanAnother}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const denominationColor = DENOMINATION_COLORS[denominationNum as keyof typeof DENOMINATION_COLORS] || "#008751";
  const expectedFeatures = SECURITY_FEATURES[denominationNum as keyof typeof SECURITY_FEATURES] || [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={isAuthenticBool ? ["#008751", "#00A86B"] : ["#FF4444", "#FF6B6B"]}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            {isAuthenticBool ? (
              <CheckCircle color="#fff" size={48} />
            ) : (
              <AlertTriangle color="#fff" size={48} />
            )}
            <Text style={styles.resultTitle}>
              {isAuthenticBool ? "Authentic Note" : "Suspicious Note"}
            </Text>
            <Text style={styles.resultSubtitle}>
              ₦{denominationNum} Nigerian Naira
            </Text>
            <View style={styles.confidenceContainer}>
              <Text style={styles.confidenceLabel}>Confidence</Text>
              <Text style={styles.confidenceValue}>{confidenceNum}%</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Image */}
        <View style={styles.imageSection}>
          <Image source={{ uri: imageUri }} style={styles.resultImage} />
        </View>

        {/* Analysis Details */}
        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Security Features Analysis</Text>
          
          {/* Detected Features */}
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Detected Features</Text>
            {parsedFeatures.length > 0 ? (
              parsedFeatures.map((feature: string) => (
                <View key={feature} style={styles.featureItem}>
                  <CheckCircle color="#008751" size={16} />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.noFeaturesText}>No specific features detected</Text>
            )}
          </View>

          {/* Expected Features */}
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Expected Features for ₦{denominationNum}</Text>
            {expectedFeatures.map((feature) => {
              const isDetected = parsedFeatures.some((detected: string) => 
                detected.toLowerCase().includes(feature.name.toLowerCase()) ||
                feature.name.toLowerCase().includes(detected.toLowerCase())
              );
              
              return (
                <View key={feature.name} style={styles.expectedFeatureItem}>
                  <View style={[
                    styles.featureStatus,
                    { backgroundColor: isDetected ? "#E8F5E8" : "#FFF0F0" }
                  ]}>
                    {isDetected ? (
                      <CheckCircle color="#008751" size={16} />
                    ) : (
                      <Eye color="#FF4444" size={16} />
                    )}
                  </View>
                  <View style={styles.featureInfo}>
                    <Text style={[
                      styles.featureName,
                      { color: isDetected ? "#008751" : "#666" }
                    ]}>
                      {feature.name}
                    </Text>
                    <Text style={styles.featureDescription}>
                      {feature.description}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Concerns */}
          {parsedConcerns.length > 0 && (
            <View style={styles.concernsContainer}>
              <Text style={styles.concernsTitle}>Areas of Concern</Text>
              {parsedConcerns.map((concern: string) => (
                <View key={concern} style={styles.concernItem}>
                  <AlertTriangle color="#FF4444" size={16} />
                  <Text style={styles.concernText}>{concern}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Reference Comparison */}
          {referenceComparison && (
            <View style={styles.referenceContainer}>
              <View style={styles.referenceHeader}>
                <Database color="#008751" size={20} />
                <Text style={styles.referenceTitle}>
                  Reference Comparison ({referenceCount || '0'} references)
                </Text>
              </View>
              <Text style={styles.referenceText}>{referenceComparison}</Text>
            </View>
          )}

          {/* Analysis Summary */}
          {analysis && (
            <View style={styles.analysisContainer}>
              <Text style={styles.analysisTitle}>Analysis Summary</Text>
              <Text style={styles.analysisText}>{analysis}</Text>
            </View>
          )}
        </View>

        {/* Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleScanAnother}>
            <Camera color="#fff" size={20} />
            <Text style={styles.primaryButtonText}>Scan Another Note</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.secondaryButton} onPress={handleGoHome}>
            <Home color="#008751" size={20} />
            <Text style={styles.secondaryButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF4444",
    marginTop: 20,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 32,
  },
  retryButton: {
    backgroundColor: "#FF4444",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  headerContent: {
    alignItems: "center",
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 16,
    marginBottom: 4,
  },
  resultSubtitle: {
    fontSize: 16,
    color: "#E8F5E8",
    marginBottom: 20,
  },
  confidenceContainer: {
    alignItems: "center",
  },
  confidenceLabel: {
    fontSize: 14,
    color: "#E8F5E8",
    marginBottom: 4,
  },
  confidenceValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  imageSection: {
    alignItems: "center",
    padding: 20,
  },
  resultImage: {
    width: width * 0.8,
    height: (width * 0.8) * 0.6,
    borderRadius: 12,
    backgroundColor: "#f0f0f0",
  },
  detailsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 20,
  },
  featuresContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: "#1A1A1A",
    marginLeft: 8,
  },
  noFeaturesText: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
  expectedFeatureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  featureStatus: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  featureInfo: {
    flex: 1,
  },
  featureName: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  featureDescription: {
    fontSize: 12,
    color: "#666",
  },
  concernsContainer: {
    backgroundColor: "#FFF0F0",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#FFE0E0",
  },
  concernsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF4444",
    marginBottom: 12,
  },
  concernItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  concernText: {
    fontSize: 14,
    color: "#FF4444",
    marginLeft: 8,
    flex: 1,
  },
  analysisContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  analysisTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 12,
  },
  analysisText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  referenceContainer: {
    backgroundColor: "#E8F5E8",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#C8E6C9",
  },
  referenceHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  referenceTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#008751",
    marginLeft: 8,
  },
  referenceText: {
    fontSize: 14,
    color: "#2E7D32",
    lineHeight: 20,
  },
  actionsSection: {
    padding: 20,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: "#008751",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#008751",
    gap: 8,
  },
  secondaryButtonText: {
    color: "#008751",
    fontSize: 16,
    fontWeight: "600",
  },
});