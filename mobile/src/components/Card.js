import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../theme';
import { EditIcon } from '../constants/icons';

const Card = ({ title, onEdit, children }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardLabel}>{title}</Text>
        {onEdit && (
          <TouchableOpacity onPress={onEdit} style={styles.editBtn}>
            <EditIcon size={14} color={theme.colors.blue} />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.cardBody}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.card,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  cardLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: theme.colors.text,
    textTransform: 'uppercase',
  },
  cardBody: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 13,
  },
  editBtn: {
    padding: 5,
    borderRadius: 7,
  },
});

export default Card;
