import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useTrackEvent } from '@optimizely/react-sdk';
import { Events } from '../config/optimizely.config';
import { theme } from '../config/theme';

export default function SavingsScreen() {
  const [trackEvent] = useTrackEvent();
  const [goalName, setGoalName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');

  const handleCreateGoal = () => {
    if (!goalName || !targetAmount || parseFloat(targetAmount) <= 0) {
      Alert.alert('Error', 'Please enter a valid goal name and amount');
      return;
    }

    trackEvent(Events.SAVINGS_GOAL_CREATED, {
      goalName,
      targetAmount: parseFloat(targetAmount),
    });

    Alert.alert(
      'Goal Created!',
      `"${goalName}" savings goal of €${targetAmount} has been created.`,
      [
        {
          text: 'OK',
          onPress: () => {
            setGoalName('');
            setTargetAmount('');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Savings Goals</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Create New Goal</Text>

        <Text style={styles.label}>Goal Name</Text>
        <TextInput
          style={styles.input}
          value={goalName}
          onChangeText={setGoalName}
          placeholder="e.g., Vacation, New Car"
        />

        <Text style={styles.label}>Target Amount (€)</Text>
        <TextInput
          style={styles.input}
          value={targetAmount}
          onChangeText={setTargetAmount}
          placeholder="0.00"
          keyboardType="decimal-pad"
        />

        <TouchableOpacity style={styles.createButton} onPress={handleCreateGoal}>
          <Text style={styles.createButtonText}>Create Goal</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Active Goals</Text>

        {/* Vacation Goal */}
        <View style={styles.goalItem}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalName}>Vacation</Text>
            <Text style={styles.goalAmount}>€3,200 / €5,000</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '64%' }]} />
          </View>
          <Text style={styles.progressText}>64% complete</Text>
        </View>

        {/* Car Goal */}
        <View style={styles.goalItem}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalName}>New Car</Text>
            <Text style={styles.goalAmount}>€8,500 / €20,000</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '42.5%', backgroundColor: theme.colors.success }]} />
          </View>
          <Text style={styles.progressText}>42.5% complete</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tips</Text>
        <Text style={styles.tipText}>
          💡 Set up automatic transfers to reach your goals faster!
        </Text>
        <Text style={styles.tipText}>
          💡 Review and adjust your goals monthly to stay on track.
        </Text>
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
  cardTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  label: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  input: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    fontSize: theme.fontSize.md,
    marginBottom: theme.spacing.sm,
  },
  createButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  createButtonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.md,
    fontWeight: '600',
  },
  goalItem: {
    marginBottom: theme.spacing.lg,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  goalName: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  goalAmount: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
    marginBottom: theme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
  },
  progressText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  tipText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text.secondary,
    lineHeight: 24,
    marginBottom: theme.spacing.sm,
  },
});
