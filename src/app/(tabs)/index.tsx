import { useAuth } from "@/contexts/AuthContext";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Camera, Shield, TrendingUp, Users } from "lucide-react-native";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { scanHistory } = useAuth();

  const recentScans = scanHistory.slice(0, 3);
  const authenticScans = scanHistory.filter((scan) => scan.isAuthentic).length;
  const totalScans = scanHistory.length;

  const handleQuickScan = () => {
    router.push("/scan");
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome back!</Text>
          <Text style={styles.title}>Naira Authenticator</Text>
          <View style={{ justifyContent: "center", alignItems: "center", marginTop:10}}>
            <Text style={{paddingTop:20}}>Project Submitted by: </Text>
            <Text style={{fontSize:16, fontWeight:'bold', paddingTop:5}}>EKANEM ETIM OKON & GODSUCCESS AMBROSE</Text>
          </View>
        </View>

        {/* Quick Scan Card */}
        <LinearGradient
          colors={["#008751", "#00A86B"]}
          style={styles.quickScanCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.quickScanContent}>
            <View style={styles.quickScanText}>
              <Text style={styles.quickScanTitle}>Quick Scan</Text>
              <Text style={styles.quickScanSubtitle}>
                Verify your Naira notes instantly
              </Text>
            </View>
            <TouchableOpacity
              style={styles.scanButton}
              onPress={handleQuickScan}
            >
              <Camera color="#008751" size={24} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Shield color="#008751" size={24} />
            <Text style={styles.statNumber}>{authenticScans}</Text>
            <Text style={styles.statLabel}>Authentic</Text>
          </View>
          <View style={styles.statCard}>
            <TrendingUp color="#FF6B35" size={24} />
            <Text style={styles.statNumber}>{totalScans}</Text>
            <Text style={styles.statLabel}>Total Scans</Text>
          </View>
          <View style={styles.statCard}>
            <Users color="#4A90E2" size={24} />
            <Text style={styles.statNumber}>
              {totalScans > 0
                ? Math.round((authenticScans / totalScans) * 100)
                : 0}
              %
            </Text>
            <Text style={styles.statLabel}>Success Rate</Text>
          </View>
        </View>

        {/* Recent Activity */}
        {recentScans.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Scans</Text>
            {recentScans.map((scan) => (
              <View key={scan.id} style={styles.recentScanCard}>
                <View style={styles.recentScanInfo}>
                  <Text style={styles.recentScanDenomination}>
                    ₦{scan.denomination}
                  </Text>
                  <Text style={styles.recentScanTime}>
                    {new Date(scan.timestamp).toLocaleDateString()}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: scan.isAuthentic ? "#E8F5E8" : "#FFF0F0",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color: scan.isAuthentic ? "#008751" : "#FF4444",
                      },
                    ]}
                  >
                    {scan.isAuthentic ? "Authentic" : "Suspicious"}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Camera color="#008751" size={20} />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>Capture</Text>
                <Text style={styles.featureDescription}>
                  Take a clear photo of your Naira note
                </Text>
              </View>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Shield color="#008751" size={20} />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>Analyze</Text>
                <Text style={styles.featureDescription}>
                  AI checks all security features
                </Text>
              </View>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <TrendingUp color="#008751" size={20} />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>Verify</Text>
                <Text style={styles.featureDescription}>
                  Get instant authenticity results
                </Text>
              </View>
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
  },
  greeting: {
    fontSize: 16,
    color: "#666",
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A1A1A",
  },
  quickScanCard: {
    margin: 20,
    borderRadius: 16,
    padding: 20,
  },
  quickScanContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  quickScanText: {
    flex: 1,
  },
  quickScanTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  quickScanSubtitle: {
    fontSize: 14,
    color: "#E8F5E8",
  },
  scanButton: {
    backgroundColor: "#fff",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 16,
  },
  recentScanCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  recentScanInfo: {
    flex: 1,
  },
  recentScanDenomination: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1A1A1A",
  },
  recentScanTime: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  featuresList: {
    gap: 16,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E8F5E8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 2,
  },
  featureDescription: {
    fontSize: 14,
    color: "#666",
  },
});
