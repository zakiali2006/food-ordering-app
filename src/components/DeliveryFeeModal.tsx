import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../theme/tokens';
import { CustomButton } from './CustomButton';

interface DeliveryFeeModalProps {
  visible: boolean;
  selectedTier: 'Mainland' | 'Island';
  onSelectTier: (tier: 'Mainland' | 'Island') => void;
  onCancel: () => void;
  onProceed: () => void;
}

export const DeliveryFeeModal: React.FC<DeliveryFeeModalProps> = ({
  visible,
  selectedTier,
  onSelectTier,
  onCancel,
  onProceed,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={[styles.modalBox, SHADOWS.floating]} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.title}>Please note</Text>

          <View style={styles.tiersBox}>
            {/* Mainland option */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onSelectTier('Mainland')}
              style={[
                styles.tierRow,
                selectedTier === 'Mainland' && styles.tierRowActive,
              ]}
            >
              <View style={styles.tierHeader}>
                <View
                  style={[
                    styles.radioCircle,
                    selectedTier === 'Mainland' && styles.radioCircleActive,
                  ]}
                >
                  {selectedTier === 'Mainland' && <View style={styles.radioDot} />}
                </View>
                <Text style={styles.tierName}>DELIVERY TO MAINLAND</Text>
              </View>
              <Text style={styles.tierCost}>N1000 - N2000</Text>
            </TouchableOpacity>

            <View style={styles.line} />

            {/* Island option */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onSelectTier('Island')}
              style={[
                styles.tierRow,
                selectedTier === 'Island' && styles.tierRowActive,
              ]}
            >
              <View style={styles.tierHeader}>
                <View
                  style={[
                    styles.radioCircle,
                    selectedTier === 'Island' && styles.radioCircleActive,
                  ]}
                >
                  {selectedTier === 'Island' && <View style={styles.radioDot} />}
                </View>
                <Text style={styles.tierName}>DELIVERY TO ISLAND</Text>
              </View>
              <Text style={styles.tierCost}>N2000 - N3000</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.btnRow}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onCancel}
              style={styles.cancelBtn}
            >
              <Text style={styles.cancelLabel}>Cancel</Text>
            </TouchableOpacity>

            <CustomButton
              title="Proceed"
              size="md"
              onPress={onProceed}
              style={styles.proceedBtn}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalBox: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    paddingVertical: 24,
    paddingHorizontal: 24,
  },
  title: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: 20,
    fontWeight: '700',
  },
  tiersBox: {
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: RADIUS.lg,
    padding: 12,
    marginBottom: 24,
  },
  tierRow: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: RADIUS.md,
  },
  tierRowActive: {
    backgroundColor: 'rgba(250, 74, 12, 0.08)',
  },
  tierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleActive: {
    borderColor: COLORS.primary,
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  tierName: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  tierCost: {
    ...TYPOGRAPHY.bodyMedium,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginLeft: 28,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 16,
  },
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  cancelLabel: {
    ...TYPOGRAPHY.bodyMedium,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  proceedBtn: {
    minHeight: 46,
    paddingVertical: 10,
    paddingHorizontal: 28,
  },
});
