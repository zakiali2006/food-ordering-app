import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import {
  User,
  ShoppingBag,
  Tag,
  FileText,
  Shield,
  ArrowRight,
} from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../theme/tokens';
import { useAuthStore } from '../store/useAuthStore';

export const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const { navigation } = props;
  const logout = useAuthStore((state) => state.logout);

  const handleSignOut = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => {
          logout();
          navigation.closeDrawer();
          navigation.reset({
            index: 0,
            routes: [{ name: 'Auth' }],
          });
        },
      },
    ]);
  };

  const navLinks = [
    {
      title: 'Profile',
      icon: <User size={22} color="#FFF" />,
      action: () => {
        navigation.closeDrawer();
        navigation.navigate('MainTabs', { screen: 'ProfileTab' });
      },
      hasDivider: true,
    },
    {
      title: 'orders',
      icon: <ShoppingBag size={22} color="#FFF" />,
      action: () => {
        navigation.closeDrawer();
        navigation.navigate('MainTabs', { screen: 'HistoryTab' });
      },
      hasDivider: true,
    },
    {
      title: 'offer and promo',
      icon: <Tag size={22} color="#FFF" />,
      action: () => {
        navigation.closeDrawer();
        navigation.navigate('Offers');
      },
      hasDivider: true,
    },
    {
      title: 'Privacy policy',
      icon: <FileText size={22} color="#FFF" />,
      action: () => {
        navigation.closeDrawer();
        navigation.navigate('StaticInfo', { type: 'privacy' });
      },
      hasDivider: true,
    },
    {
      title: 'Security',
      icon: <Shield size={22} color="#FFF" />,
      action: () => {
        navigation.closeDrawer();
        navigation.navigate('StaticInfo', { type: 'security' });
      },
      hasDivider: false,
    },
  ];

  return (
    <View style={styles.container}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollArea}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.itemsList}>
          {navLinks.map((item, index) => (
            <React.Fragment key={index}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={item.action}
                style={styles.linkRow}
              >
                {item.icon}
                <Text style={styles.linkTitle}>{item.title}</Text>
              </TouchableOpacity>
              {item.hasDivider && <View style={styles.line} />}
            </React.Fragment>
          ))}
        </View>
      </DrawerContentScrollView>

      {/* Sign out link */}
      <View style={styles.bottomArea}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleSignOut}
          style={styles.signOutBtn}
        >
          <Text style={styles.signOutText}>Sign-out</Text>
          <ArrowRight size={20} color="#FFF" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 40,
    paddingLeft: 24,
  },
  scrollArea: {
    paddingTop: 40,
  },
  itemsList: {
    paddingRight: 30,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 18,
  },
  linkTitle: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    fontWeight: '600',
    color: '#FFF',
  },
  line: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    marginLeft: 38,
  },
  bottomArea: {
    paddingTop: 20,
    paddingBottom: 10,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  signOutText: {
    ...TYPOGRAPHY.title,
    fontSize: 17,
    fontWeight: '700',
    color: '#FFF',
  },
});
