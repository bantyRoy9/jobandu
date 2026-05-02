import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from "react-native";
import { useTranslation } from "@jobandu/i18n";

const { width } = Dimensions.get("window");

/**
 * Mobile Home Screen — React Native version of the homepage.
 * Uses native components + StyleSheet instead of Tailwind.
 * Shares i18n translations with the web app.
 */
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <HeroSection />
        <StatsSection />
        <ServicesPreview />
        <CtaBanner />
        <WhyJobandu />
      </ScrollView>
    </View>
  );
}

/* ─── Hero Section ──────────────────────────────────────── */
function HeroSection() {
  const { t } = useTranslation("home");
  const { t: tc } = useTranslation("common");

  return (
    <View style={styles.hero}>
      {/* Badge */}
      <View style={styles.heroBadge}>
        <View style={styles.heroBadgeDot} />
        <Text style={styles.heroBadgeText}>{t("heroLabel")}</Text>
      </View>

      {/* Title */}
      <Text style={styles.heroTitle}>{t("heroTitle")}</Text>
      <Text style={styles.heroHighlight}>{t("heroHighlight")}</Text>

      {/* Description */}
      <Text style={styles.heroDesc}>{t("heroDesc")}</Text>

      {/* CTAs */}
      <View style={styles.heroActions}>
        <TouchableOpacity style={styles.btnPrimary}>
          <Text style={styles.btnPrimaryText}>{t("heroCta1")}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnSecondary}>
          <Text style={styles.btnSecondaryText}>{t("heroCta2")}</Text>
        </TouchableOpacity>
      </View>

      {/* Trust Stats */}
      <View style={styles.trustRow}>
        <TrustStat value={t("heroTrust1")} label={t("heroTrust1Label")} />
        <View style={styles.trustSep} />
        <TrustStat value={t("heroTrust2")} label={t("heroTrust2Label")} />
        <View style={styles.trustSep} />
        <TrustStat value={t("heroTrust3")} label={t("heroTrust3Label")} />
      </View>
    </View>
  );
}

function TrustStat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.trustItem}>
      <Text style={styles.trustValue}>{value}</Text>
      <Text style={styles.trustLabel}>{label}</Text>
    </View>
  );
}

/* ─── Stats Section ─────────────────────────────────────── */
function StatsSection() {
  const { t } = useTranslation("home");

  const stats = [
    { num: t("stat1Num"), label: t("stat1Label") },
    { num: t("stat2Num"), label: t("stat2Label") },
    { num: t("stat3Num"), label: t("stat3Label") },
    { num: t("stat4Num"), label: t("stat4Label") },
  ];

  return (
    <View style={styles.statsSection}>
      <Text style={styles.sectionLabel}>{t("statsLabel")}</Text>
      <Text style={styles.sectionTitleLight}>{t("statsTitle")}</Text>
      <View style={styles.statsGrid}>
        {stats.map((stat, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statNum}>{stat.num}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/* ─── Services Preview ──────────────────────────────────── */
function ServicesPreview() {
  const { t } = useTranslation("home");

  const services = [
    { icon: "🏭", title: t("service1Title"), desc: t("service1Desc") },
    { icon: "⚙️", title: t("service2Title"), desc: t("service2Desc") },
    { icon: "🚛", title: t("service3Title"), desc: t("service3Desc") },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{t("servicesLabel")}</Text>
      <Text style={styles.sectionTitle}>{t("servicesTitle")}</Text>
      <Text style={styles.sectionSubtitle}>{t("servicesSubtitle")}</Text>

      {services.map((svc, i) => (
        <View key={i} style={styles.serviceCard}>
          <View style={styles.serviceIcon}>
            <Text style={{ fontSize: 28 }}>{svc.icon}</Text>
          </View>
          <Text style={styles.serviceTitle}>{svc.title}</Text>
          <Text style={styles.serviceDesc}>{svc.desc}</Text>
        </View>
      ))}
    </View>
  );
}

/* ─── CTA Banner ────────────────────────────────────────── */
function CtaBanner() {
  const { t } = useTranslation("home");
  const { t: tc } = useTranslation("common");

  return (
    <View style={styles.ctaBanner}>
      <Text style={styles.ctaTitle}>{t("ctaTitle")}</Text>
      <Text style={styles.ctaDesc}>{t("ctaDesc")}</Text>
      <Text style={styles.ctaPhone}>{tc("company.phone")}</Text>
      <TouchableOpacity style={styles.ctaBtn}>
        <Text style={styles.ctaBtnText}>📞 {t("ctaBtn")}</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ─── Why Jobandu ───────────────────────────────────────── */
function WhyJobandu() {
  const { t } = useTranslation("home");
  const { t: tc } = useTranslation("common");

  const badges = [
    { icon: "📋", title: tc("trust.t1Title"), desc: tc("trust.t1Desc") },
    { icon: "🛡️", title: tc("trust.t2Title"), desc: tc("trust.t2Desc") },
    { icon: "🕐", title: tc("trust.t3Title"), desc: tc("trust.t3Desc") },
    { icon: "💚", title: tc("trust.t4Title"), desc: tc("trust.t4Desc") },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{t("whyLabel")}</Text>
      <Text style={styles.sectionTitle}>{t("whyTitle")}</Text>
      <Text style={styles.sectionSubtitle}>{t("whySubtitle")}</Text>

      <View style={styles.badgeGrid}>
        {badges.map((badge, i) => (
          <View key={i} style={styles.badgeCard}>
            <View style={styles.badgeIcon}>
              <Text style={{ fontSize: 24 }}>{badge.icon}</Text>
            </View>
            <Text style={styles.badgeTitle}>{badge.title}</Text>
            <Text style={styles.badgeDesc}>{badge.desc}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/* ─── Styles ────────────────────────────────────────────── */
const COLORS = {
  primary: "#22C55E",
  primaryDark: "#16A34A",
  secondary: "#0A1628",
  secondaryAlt: "#0F2040",
  white: "#FFFFFF",
  textPrimary: "#0A1628",
  textSecondary: "#475569",
  textMuted: "#94A3B8",
  border: "#E2E8F0",
  surface2: "#F8FAFC",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
  },

  // Hero
  hero: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(34, 197, 94, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(34, 197, 94, 0.3)",
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignSelf: "flex-start",
    marginBottom: 24,
  },
  heroBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  heroBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: "900",
    color: COLORS.white,
    lineHeight: 40,
    marginBottom: 4,
  },
  heroHighlight: {
    fontSize: 36,
    fontWeight: "900",
    color: COLORS.primary,
    lineHeight: 40,
    marginBottom: 20,
  },
  heroDesc: {
    fontSize: 16,
    color: "rgba(255,255,255,0.7)",
    lineHeight: 26,
    marginBottom: 28,
  },
  heroActions: {
    flexDirection: "column",
    gap: 12,
    marginBottom: 32,
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
  },
  btnPrimaryText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },
  btnSecondary: {
    backgroundColor: "transparent",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
  },
  btnSecondaryText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },

  // Trust stats
  trustRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  trustItem: {
    alignItems: "center",
  },
  trustValue: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.primary,
  },
  trustLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.5)",
    marginTop: 2,
  },
  trustSep: {
    width: 1,
    height: 36,
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  // Stats section
  statsSection: {
    backgroundColor: COLORS.secondaryAlt,
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  statCard: {
    width: "50%",
    alignItems: "center",
    paddingVertical: 20,
  },
  statNum: {
    fontSize: 36,
    fontWeight: "900",
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.65)",
    fontWeight: "500",
    marginTop: 4,
    textAlign: "center",
  },

  // Generic section
  section: {
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 2,
    color: COLORS.primary,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.textPrimary,
    lineHeight: 32,
    marginBottom: 8,
  },
  sectionTitleLight: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.white,
    lineHeight: 32,
    marginBottom: 8,
    textAlign: "center",
  },
  sectionSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: 24,
  },

  // Service cards
  serviceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  serviceIcon: {
    width: 56,
    height: 56,
    backgroundColor: "rgba(34, 197, 94, 0.15)",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  serviceDesc: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },

  // CTA Banner
  ctaBanner: {
    marginHorizontal: 24,
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    marginBottom: 16,
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: COLORS.white,
    textAlign: "center",
    marginBottom: 8,
  },
  ctaDesc: {
    fontSize: 16,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    marginBottom: 4,
  },
  ctaPhone: {
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.white,
    marginBottom: 20,
  },
  ctaBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.4)",
    width: "100%",
    alignItems: "center",
  },
  ctaBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },

  // Trust badges
  badgeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  badgeCard: {
    width: "50%",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  badgeIcon: {
    width: 52,
    height: 52,
    backgroundColor: "rgba(34, 197, 94, 0.15)",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  badgeTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: "center",
    marginBottom: 4,
  },
  badgeDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
});
