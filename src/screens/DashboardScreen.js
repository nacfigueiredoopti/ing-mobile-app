import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useDecision, useTrackEvent } from '@optimizely/react-sdk';
import { FeatureFlags, Events } from '../config/optimizely.config';
import { theme } from '../config/theme';

export default function DashboardScreen() {
  const [trackEvent] = useTrackEvent();

  useEffect(() => {
    trackEvent(Events.DASHBOARD_VIEW);
  }, [trackEvent]);

  // Get feature flag decisions
  const [dashboardLayoutDecision] = useDecision(FeatureFlags.NEW_DASHBOARD_LAYOUT);
  const layout = dashboardLayoutDecision.variables?.layout || 'two-column';

  const [buttonColorDecision] = useDecision(FeatureFlags.CHECKOUT_BUTTON_COLOR);
  const buttonColor = buttonColorDecision.variables?.color || 'white';

  const [heroBannerDecision] = useDecision(FeatureFlags.HERO_BANNER_VARIANT);
  const heroVariant = heroBannerDecision.variables?.variant || 'default';
  const heroSize = heroBannerDecision.variables?.size || 'default';

  const [showSavingsGoals] = useDecision(FeatureFlags.SHOW_SAVINGS_GOALS);
  const [enableQuickTransfer] = useDecision(FeatureFlags.ENABLE_QUICK_TRANSFER);

  // Debug logging
  useEffect(() => {
    console.log('🔍 Optimizely Debug Info:');
    console.log('Button Color:', buttonColor);
    console.log('Layout:', layout);
    console.log('Hero Variant:', heroVariant);
    console.log('Hero Size:', heroSize);
    console.log('Show Savings Goals:', showSavingsGoals?.enabled);
    console.log('Enable Quick Transfer:', enableQuickTransfer?.enabled);
  }, [buttonColor, layout, heroVariant, heroSize, showSavingsGoals, enableQuickTransfer]);

  const handleCTAClick = () => {
    trackEvent(Events.CTA_CLICKED, {
      buttonColor,
      location: 'hero_banner'
    });
    Alert.alert('CTA Clicked!', 'This event has been tracked in Optimizely.');
  };

  const getHeroBannerColor = () => {
    if (heroVariant === 'gradient') return theme.colors.primary;
    if (heroVariant === 'dark') return theme.colors.secondary;
    return theme.colors.primary;
  };

  const getButtonColor = () => {
    if (buttonColor === 'green') return '#00A755';
    if (buttonColor === 'blue') return '#1976D2';
    if (buttonColor === 'purple') return '#7B1FA2';
    return theme.colors.white;
  };

  const getButtonTextColor = () => {
    if (buttonColor === 'white') return theme.colors.primary;
    return theme.colors.white;
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero Banner */}
      <View style={[styles.heroBanner, { backgroundColor: getHeroBannerColor() }]}>
        <Text style={[
          styles.heroTitle,
          heroSize === 'large' && styles.heroTitleLarge
        ]}>
          Welcome back!
        </Text>
        <Text style={styles.heroSubtitle}>Manage your finances with ease</Text>
        <TouchableOpacity
          style={[styles.ctaButton, { backgroundColor: getButtonColor() }]}
          onPress={handleCTAClick}
        >
          <Text style={[styles.ctaButtonText, { color: getButtonTextColor() }]}>
            Get Started
          </Text>
        </TouchableOpacity>
        {dashboardLayoutDecision?.enabled && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>New Layout</Text>
          </View>
        )}
      </View>

      {/* Account Cards */}
      <View style={[
        styles.grid,
        layout === 'three-column' && styles.gridThreeColumn
      ]}>
        {/* Checking Account */}
        <View style={styles.card}>
          <Text style={styles.accountType}>Checking Account</Text>
          <Text style={styles.cardTitle}>Primary Checking</Text>
          <Text style={styles.balance}>€4,532.50</Text>
          {enableQuickTransfer?.enabled && (
            <TouchableOpacity style={[styles.quickTransferButton]}>
              <Text style={styles.quickTransferText}>Quick Transfer</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Savings Account */}
        <View style={styles.card}>
          <Text style={styles.accountType}>Savings Account</Text>
          <Text style={styles.cardTitle}>Emergency Fund</Text>
          <Text style={styles.balance}>€12,450.00</Text>
          <Text style={styles.interestRate}>+2.5% interest rate</Text>
        </View>

        {/* Investment Account (only in 3-column layout) */}
        {layout === 'three-column' && (
          <View style={styles.card}>
            <Text style={styles.accountType}>Investment Account</Text>
            <Text style={styles.cardTitle}>Portfolio</Text>
            <Text style={styles.balance}>€28,750.00</Text>
            <Text style={styles.gainText}>+12.3% this year</Text>
          </View>
        )}
      </View>

      {/* Savings Goals */}
      {showSavingsGoals?.enabled && (
        <View style={styles.card}>
          <View style={styles.savingsHeader}>
            <Text style={styles.cardTitle}>Savings Goals</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>New Feature</Text>
            </View>
          </View>

          {/* Vacation Goal */}
          <View style={styles.goalItem}>
            <View style={styles.goalHeader}>
              <Text>Vacation</Text>
              <Text>€3,200 / €5,000</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '64%', backgroundColor: theme.colors.primary }]} />
            </View>
          </View>

          {/* Car Goal */}
          <View style={styles.goalItem}>
            <View style={styles.goalHeader}>
              <Text>New Car</Text>
              <Text>€8,500 / €20,000</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '42.5%', backgroundColor: theme.colors.success }]} />
            </View>
          </View>
        </View>
      )}

      {/* Info Cards */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Financial Tips</Text>
        <Text style={styles.infoText}>
          Save at least 20% of your monthly income for future goals.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Market Trends</Text>
        <Text style={styles.infoText}>
          European markets showing positive growth this quarter.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  heroBanner: {
    padding: theme.spacing.xl,
    margin: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  heroTitle: {
    fontSize: theme.fontSize.xxl,
    fontWeight: 'bold',
    color: theme.colors.white,
    marginBottom: theme.spacing.sm,
  },
  heroTitleLarge: {
    fontSize: 42,
  },
  heroSubtitle: {
    fontSize: theme.fontSize.lg,
    color: theme.colors.white,
    opacity: 0.95,
    marginBottom: theme.spacing.lg,
  },
  ctaButton: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: theme.borderRadius.md,
    alignSelf: 'flex-start',
  },
  ctaButtonText: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
  },
  badge: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: theme.borderRadius.full,
    alignSelf: 'flex-start',
    marginTop: theme.spacing.sm,
  },
  badgeText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.xs,
    fontWeight: '600',
  },
  grid: {
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  gridThreeColumn: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  accountType: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
  },
  cardTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  balance: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginVertical: theme.spacing.md,
  },
  interestRate: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.success,
    marginTop: theme.spacing.sm,
  },
  gainText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.success,
    marginTop: theme.spacing.sm,
  },
  quickTransferButton: {
    backgroundColor: '#1976D2',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: theme.borderRadius.md,
    marginTop: theme.spacing.md,
    alignItems: 'center',
  },
  quickTransferText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.md,
    fontWeight: '600',
  },
  savingsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  goalItem: {
    marginBottom: theme.spacing.md,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  infoText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text.secondary,
    lineHeight: 24,
  },
});
