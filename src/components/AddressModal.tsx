import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../theme/tokens';
import { CustomButton } from './CustomButton';
import { DeliveryAddress } from '../types/models';

interface AddressModalProps {
  visible: boolean;
  initialAddress: DeliveryAddress;
  onClose: () => void;
  onSave: (address: DeliveryAddress) => void;
}

export const AddressModal: React.FC<AddressModalProps> = ({
  visible,
  initialAddress,
  onClose,
  onSave,
}) => {
  const [fullName, setFullName] = useState(initialAddress.fullName);
  const [addressLine, setAddressLine] = useState(initialAddress.addressLine);
  const [phoneNumber, setPhoneNumber] = useState(initialAddress.phoneNumber);

  const handleSave = () => {
    onSave({
      fullName: fullName.trim() || initialAddress.fullName,
      addressLine: addressLine.trim() || initialAddress.addressLine,
      phoneNumber: phoneNumber.trim() || initialAddress.phoneNumber,
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={[styles.card, SHADOWS.floating]}
          onPress={(e) => e.stopPropagation()}
        >
          <Text style={styles.title}>Update Address</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Recipient Name</Text>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="e.g. Marvis Kparobo"
              style={styles.input}
              placeholderTextColor={COLORS.textPlaceholder}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Street Address</Text>
            <TextInput
              value={addressLine}
              onChangeText={setAddressLine}
              placeholder="Full address details"
              style={[styles.input, styles.multilineInput]}
              multiline
              numberOfLines={3}
              placeholderTextColor={COLORS.textPlaceholder}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="+234 ..."
              keyboardType="phone-pad"
              style={styles.input}
              placeholderTextColor={COLORS.textPlaceholder}
            />
          </View>

          <View style={styles.buttonRow}>
            <CustomButton
              title="Cancel"
              variant="outline"
              size="md"
              onPress={onClose}
              style={styles.halfBtn}
            />
            <CustomButton
              title="Save"
              size="md"
              onPress={handleSave}
              style={styles.halfBtn}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: 24,
  },
  title: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: 18,
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  multilineInput: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  halfBtn: {
    flex: 1,
  },
});
