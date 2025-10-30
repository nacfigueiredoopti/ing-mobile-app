import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { theme } from '../config/theme';

export default function AccountsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>My Accounts</Text>

      <View style={styles.card}>
        <Text style={styles.accountType}>Checking Account</Text>
        <Text style={styles.accountName}>Primary Checking</Text>
        <Text style={styles.balance}>€4,532.50</Text>
        <Text style={styles.accountNumber}>Account: ****1234</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.accountType}>Savings Account</Text>
        <Text style={styles.accountName}>Emergency Fund</Text>
        <Text style={styles.balance}>€12,450.00</Text>
        <Text style={styles.accountNumber}>Account: ****5678</Text>
        <Text style={styles.interestRate}>Interest Rate: 2.5% APY</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.accountType}>Investment Account</Text>
        <Text style={styles.accountName}>Portfolio</Text>
        <Text style={styles.balance}>€28,750.00</Text>
        <Text style={styles.accountNumber}>Account: ****9012</Text>
        <Text style={styles.gainText}>YTD Gain: +12.3%</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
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
  accountName: {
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
  accountNumber: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text.secondary,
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
});
