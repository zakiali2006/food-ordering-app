import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChefLogo } from '../components/ChefLogo';
import { CustomButton } from '../components/CustomButton';
import { COLORS, RADIUS, SHADOWS, TYPOGRAPHY } from '../theme/tokens';
import { useAuthStore } from '../store/useAuthStore';

interface AuthScreenProps {
  navigation: any;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ navigation }) => {
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('Dosamarvis@gmail.com');
  const [password, setPassword] = useState('••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const login = useAuthStore((state) => state.login);
  const signup = useAuthStore((state) => state.signup);

  const handleAuth = () => {
    setIsLoading(true);

    setTimeout(() => {
      if (tab === 'login') {
        login(email, password);
      } else {
        signup(name || 'Marvis Ighedosa', email, password);
      }
      setIsLoading(false);
      navigation.replace('MainDrawer');
    }, 300);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        bounces={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* white card section with logo and tabs */}
        <SafeAreaView edges={['top']} style={[styles.topCard, SHADOWS.card]}>
          <View style={styles.logoBox}>
            <ChefLogo size={100} />
          </View>

          {/* Login and Sign-up tabs */}
          <View style={styles.tabRow}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setTab('login')}
              style={styles.tabItem}
            >
              <Text style={[styles.tabLabel, tab === 'login' && styles.activeTabLabel]}>
                Login
              </Text>
              {tab === 'login' && <View style={styles.indicator} />}
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setTab('signup')}
              style={styles.tabItem}
            >
              <Text style={[styles.tabLabel, tab === 'signup' && styles.activeTabLabel]}>
                Sign-up
              </Text>
              {tab === 'signup' && <View style={styles.indicator} />}
            </TouchableOpacity>
          </View>
        </SafeAreaView>

        {/* Input fields form */}
        <View style={styles.formArea}>
          {tab === 'signup' && (
            <View style={styles.inputField}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Marvis Ighedosa"
                placeholderTextColor={COLORS.textPlaceholder}
                style={styles.textInput}
              />
            </View>
          )}

          <View style={styles.inputField}>
            <Text style={styles.label}>Email address</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Dosamarvis@gmail.com"
              placeholderTextColor={COLORS.textPlaceholder}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.textInput}
            />
          </View>

          <View style={styles.inputField}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={COLORS.textPlaceholder}
              secureTextEntry
              style={styles.textInput}
            />
          </View>

          {tab === 'login' && (
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.forgotBox}
              onPress={() => {}}
            >
              <Text style={styles.forgotText}>Forgot passcode?</Text>
            </TouchableOpacity>
          )}

          <View style={styles.submitArea}>
            <CustomButton
              title={tab === 'login' ? 'Login' : 'Sign-up'}
              size="lg"
              loading={isLoading}
              onPress={handleAuth}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  topCard: {
    backgroundColor: COLORS.surface,
    borderBottomLeftRadius: RADIUS.xl,
    borderBottomRightRadius: RADIUS.xl,
    paddingTop: 16,
    alignItems: 'center',
  },
  logoBox: {
    marginVertical: 18,
  },
  tabRow: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 40,
    marginTop: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 16,
    position: 'relative',
  },
  tabLabel: {
    ...TYPOGRAPHY.title,
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  activeTabLabel: {
    fontWeight: '700',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    width: '80%',
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  formArea: {
    flex: 1,
    paddingHorizontal: 36,
    paddingTop: 36,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  inputField: {
    marginBottom: 26,
  },
  label: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  textInput: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: 8,
  },
  forgotBox: {
    alignSelf: 'flex-start',
    marginTop: -8,
    marginBottom: 20,
  },
  forgotText: {
    ...TYPOGRAPHY.captionMedium,
    color: COLORS.primary,
    fontWeight: '700',
  },
  submitArea: {
    marginTop: 'auto',
    paddingTop: 20,
  },
});
