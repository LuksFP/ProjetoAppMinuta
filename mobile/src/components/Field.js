import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

const Field = ({ label, value, subValue, icon: Icon, color = theme.colors.blue }) => {
  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        {Icon && <Icon size={16} color={color} />}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      {subValue && <Text style={styles.subValue}>{subValue}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  field: {
    flex: 1,
    gap: 2,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  label: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: theme.colors.labelClr,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 13.5,
    fontWeight: '500',
    color: theme.colors.text,
    lineHeight: 18,
  },
  subValue: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.labelClr,
    marginTop: 1,
  },
});

export default Field;
