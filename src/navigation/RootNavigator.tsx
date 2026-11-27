import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { AuthScreen } from '../screens/AuthScreen';
import { DrawerNavigator } from './DrawerNavigator';
import { SearchScreen } from '../screens/SearchScreen';
import { MenuScreen } from '../screens/MenuScreen';
import { DishDetailScreen } from '../screens/DishDetailScreen';
import { CartScreen } from '../screens/CartScreen';
import { CheckoutDeliveryScreen } from '../screens/CheckoutDeliveryScreen';
import { CheckoutPaymentScreen } from '../screens/CheckoutPaymentScreen';
import { OffersScreen } from '../screens/OffersScreen';
import { StaticInfoScreen } from '../screens/StaticInfoScreen';
import { RootStackParamList } from './types';
import { useAuthStore } from '../store/useAuthStore';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const hasSeenOnboarding = useAuthStore((state) => state.hasSeenOnboarding);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Determine initial route cleanly
  const initialRouteName = !hasSeenOnboarding
    ? 'Onboarding'
    : !isAuthenticated
    ? 'Auth'
    : 'MainDrawer';

  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Menu" component={MenuScreen} />
      <Stack.Screen name="DishDetail" component={DishDetailScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="CheckoutDelivery" component={CheckoutDeliveryScreen} />
      <Stack.Screen name="CheckoutPayment" component={CheckoutPaymentScreen} />
      <Stack.Screen name="Offers" component={OffersScreen} />
      <Stack.Screen name="StaticInfo" component={StaticInfoScreen} />
    </Stack.Navigator>
  );
};
