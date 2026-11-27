import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import NetInfo from '@react-native-community/netinfo';
import { RootNavigator } from './src/navigation/RootNavigator';
import { NoInternetView } from './src/components/NoInternetView';
import { COLORS } from './src/theme/tokens';

export default function App() {
  const [isConnected, setIsConnected] = useState<boolean | null>(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      // Keep connected if not explicitly false to prevent blocking initial load
      if (state.isConnected !== null) {
        setIsConnected(state.isConnected !== false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleRetry = () => {
    NetInfo.fetch().then((state) => {
      setIsConnected(state.isConnected !== false);
    });
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {isConnected === false ? (
        <NoInternetView onRetry={handleRetry} />
      ) : (
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      )}
    </SafeAreaProvider>
  );
}
