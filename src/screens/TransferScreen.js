import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useTrackEvent } from '@optimizely/react-sdk';
import { Events } from '../config/optimizely.config';
import { theme } from '../config/theme';

export default function TransferScreen() {
  const [trackEvent] = useTrackEvent();
  const [amount, setAmount] = useState('');
  const [fromAccount, setFromAccount] = useState('Checking');
  const [toAccount, setToAccount] = useState('Savings');

  const handleTransfer = () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    trackEvent(Events.TRANSFER_COMPLETED, {
      amount: parseFloat(amount),
      fromAccount,
      toAccount,
    });

    Alert.alert(
      'Transfer Successful!',
      `€${amount} transferred from ${fromAccount} to ${toAccount}`,
      [{ text: 'OK', onPress: () => setAmount('') }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Transfer Money</Text>

      <View style={styles.card}>
        <Text style={styles.label}>From Account</Text>
        <View style={styles.accountSelector}>
          <Text style={styles.accountText}>{fromAccount} Account</Text>
          <Text style={styles.balanceText}>Balance: €4,532.50</Text>
        </View>

        <Text style={styles.label}>To Account</Text>
        <View style={styles.accountSelector}>
          <Text style={styles.accountText}>{toAccount} Account</Text>
          <Text style={styles.balanceText}>Balance: €12,450.00</Text>
        </View>

        <Text style={styles.label}>Amount (€)</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="decimal-pad"
        />

        <TouchableOpacity
          style={styles.transferButton}
          onPress={handleTransfer}
        >
          <Text style={styles.transferButtonText}>Transfer Now</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recent Transfers</Text>
        <View style={styles.transferItem}>
          <View>
            <Text style={styles.transferText}>Checking → Savings</Text>
            <Text style={styles.transferDate}>Oct 18, 2025</Text>
          </View>
          <Text style={styles.transferAmount}>€500.00</Text>
        </View>
        <View style={styles.transferItem}>
          <View>
            <Text style={styles.transferText}>Checking → Investment</Text>
            <Text style={styles.transferDate}>Oct 15, 2025</Text>
          </View>
          <Text style={styles.transferAmount}>€1,000.00</Text>
        </View>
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
  label: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  accountSelector: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
  },
  accountText: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  balanceText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    fontSize: theme.fontSize.lg,
    marginBottom: theme.spacing.lg,
  },
  transferButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  transferButtonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.md,
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  transferItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.background,
  },
  transferText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text.primary,
  },
  transferDate: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  },
  transferAmount: {
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.primary,
  },
});
