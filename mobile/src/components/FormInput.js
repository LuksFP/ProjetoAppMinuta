import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { theme } from '../theme';

const FormInput = ({ label, value, onChangeText, placeholder, ...props }) => {
  return (
    <View style={styles.formGroup}>
      {label && <Text style={styles.formLabel}>{label}</Text>}
      <TextInput
        style={[styles.formInput, props.multiline && styles.formTextarea]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#aaa"
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  formGroup: {
    gap: 6,
    flex: 1,
  },
  formLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: theme.colors.labelClr,
    textTransform: 'uppercase',
  },
  formInput: {
    width: '100%',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: 10,
    fontSize: 14,
    color: theme.colors.text,
    backgroundColor: '#fafafa',
  },
  formTextarea: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
});

export default FormInput;
