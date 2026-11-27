import { NavigatorScreenParams } from '@react-navigation/native';

export type BottomTabParamList = {
  HomeTab: undefined;
  FavoritesTab: undefined;
  ProfileTab: undefined;
  HistoryTab: undefined;
};

export type DrawerParamList = {
  MainTabs: NavigatorScreenParams<BottomTabParamList>;
  ProfileDrawer: undefined;
  OrdersDrawer: undefined;
  OffersDrawer: undefined;
  PrivacyDrawer: undefined;
  SecurityDrawer: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  MainDrawer: NavigatorScreenParams<DrawerParamList> | undefined;
  Home: undefined;
  Search: undefined;
  Menu: { restaurantId: string; restaurantName: string };
  DishDetail: { dishId: string };
  Cart: undefined;
  CheckoutDelivery: undefined;
  CheckoutPayment: undefined;
  OrderHistory: undefined;
  Offers: undefined;
  Profile: undefined;
  StaticInfo: { type: 'privacy' | 'security' };
};
