import {
  DENOMINATION_COLORS,
  NAIRA_DENOMINATIONS,
  SECURITY_FEATURES,
  type NairaDenomination,
} from "@/constants/naira";
import { LinearGradient } from "expo-linear-gradient";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Eye,
  Info,
  Shield,
  Zap,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LearnScreen() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [selectedDenomination, setSelectedDenomination] =
    useState<NairaDenomination | null>(null);
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

  const toggleFeature = (featureName: string) => {
    setExpandedFeature(expandedFeature === featureName ? null : featureName);
  };

  const securityTips = [
    {
      title: "Good Lighting",
      description: "Always examine notes in good lighting conditions",
      icon: <Eye color="#008751" size={20} />,
    },
    {
      title: "Feel the Texture",
      description: "Authentic notes have raised printing you can feel",
      icon: <Shield color="#008751" size={20} />,
    },
    {
      title: "Check Multiple Features",
      description: "Don't rely on just one security feature",
      icon: <Zap color="#008751" size={20} />,
    },
    {
      title: "Compare with Known Authentic",
      description: "Compare suspicious notes with ones you trust",
      icon: <Info color="#008751" size={20} />,
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={["#008751", "#00A86B"]} style={styles.header}>
          <BookOpen color="#fff" size={32} />
          <Text style={styles.headerTitle}>Learn About Security</Text>
          <Text style={styles.headerSubtitle}>
            Understand Naira security features
          </Text>
        </LinearGradient>

        {/* Security Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security Tips</Text>
          <View style={styles.tipsContainer}>
            {securityTips.map((tip) => (
              <View key={tip.title} style={styles.tipCard}>
                <View style={styles.tipIcon}>{tip.icon}</View>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                  <Text style={styles.tipDescription}>{tip.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Denomination Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Denomination</Text>
          <View style={styles.denominationGrid}>
            {NAIRA_DENOMINATIONS.map((denomination) => {
              const color = DENOMINATION_COLORS[denomination];
              const isSelected = selectedDenomination === denomination;

              return (
                <TouchableOpacity
                  key={denomination}
                  style={[
                    styles.denominationCard,
                    isSelected && styles.denominationCardSelected,
                    { borderColor: color, width: (width - 60) / 4 },
                  ]}
                  onPress={() =>
                    setSelectedDenomination(isSelected ? null : denomination)
                  }
                >
                  <Text
                    style={[
                      styles.denominationText,
                      isSelected && styles.denominationTextSelected,
                      { color: isSelected ? "#fff" : color },
                    ]}
                  >
                    ₦{denomination}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Security Features */}
        {selectedDenomination && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Security Features for ₦{selectedDenomination}
            </Text>
            <View style={styles.featuresContainer}>
              {SECURITY_FEATURES[selectedDenomination].map((feature) => {
                const isExpanded = expandedFeature === feature.name;

                return (
                  <View key={feature.name} style={styles.featureCard}>
                    <TouchableOpacity
                      style={styles.featureHeader}
                      onPress={() => toggleFeature(feature.name)}
                    >
                      <Text style={styles.featureName}>{feature.name}</Text>
                      {isExpanded ? (
                        <ChevronDown color="#666" size={20} />
                      ) : (
                        <ChevronRight color="#666" size={20} />
                      )}
                    </TouchableOpacity>

                    {isExpanded && (
                      <View style={styles.featureContent}>
                        <Text style={styles.featureDescription}>
                          {feature.description}
                        </Text>
                        <View style={styles.checkMethodContainer}>
                          <Text style={styles.checkMethodLabel}>
                            Detection Method:
                          </Text>
                          <Text style={styles.checkMethodText}>
                            {feature.checkMethod
                              .replace("_", " ")
                              .toUpperCase()}
                          </Text>
                        </View>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* General Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Nigerian Naira</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              The Nigerian Naira is the official currency of Nigeria. Modern
              Naira notes incorporate multiple security features to prevent
              counterfeiting, including advanced printing techniques, special
              inks, and embedded security elements.
            </Text>
            <Text style={styles.infoText}>
              Lower denominations (₦5, ₦10, ₦20, ₦50) are printed on polymer
              substrate with unique transparent windows, while higher
              denominations use cotton-based paper with watermarks and security
              threads.
            </Text>
          </View>
        </View>

        {/* Warning */}
        <View style={styles.warningSection}>
          <View style={styles.warningCard}>
            <Shield color="#FF4444" size={24} />
            <View style={styles.warningContent}>
              <Text style={styles.warningTitle}>Important Notice</Text>
              <Text style={styles.warningText}>
                This project is done and submitted by EKANEM ETIM OKON and
                GODSUCCESS AMBROSE in fulfillment of their National Diploma in
                Computer Science. Always consult with banking professionals or
                authorities if you suspect counterfeit currency.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    padding: 20,
    paddingTop: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 12,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#E8F5E8",
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 16,
  },
  tipsContainer: {
    gap: 12,
  },
  tipCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E8F5E8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  denominationGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  denominationCard: {
    aspectRatio: 1,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  denominationCardSelected: {
    backgroundColor: "#008751",
  },
  denominationText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  denominationTextSelected: {
    color: "#fff",
  },
  featuresContainer: {
    gap: 8,
  },
  featureCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  featureName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    flex: 1,
  },
  featureContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  featureDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 12,
  },
  checkMethodContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkMethodLabel: {
    fontSize: 12,
    color: "#999",
    marginRight: 8,
  },
  checkMethodText: {
    fontSize: 12,
    color: "#008751",
    fontWeight: "600",
  },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
    marginBottom: 12,
  },
  warningSection: {
    padding: 20,
    paddingTop: 0,
  },
  warningCard: {
    backgroundColor: "#FFF0F0",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#FFE0E0",
  },
  warningContent: {
    flex: 1,
    marginLeft: 12,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF4444",
    marginBottom: 4,
  },
  warningText: {
    fontSize: 14,
    color: "#FF4444",
    lineHeight: 20,
  },
});
