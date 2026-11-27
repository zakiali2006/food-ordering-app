import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { COLORS } from '../theme/tokens';

interface ChefLogoProps {
  size?: number;
  showCircleBackground?: boolean;
}

export const ChefLogo: React.FC<ChefLogoProps> = ({
  size = 80,
  showCircleBackground = false,
}) => {
  const scale = size / 100;

  const content = (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Chef Hat outline and folds */}
      <Path
        d="M32 58C26 55 22 47 25 40C27 34 33 32 38 33C38 25 45 18 53 18C61 18 68 24 68 32C73 31 80 34 81 40C83 48 78 55 72 58L72 66C72 68 70 70 68 70L36 70C34 70 32 68 32 66L32 58Z"
        stroke={COLORS.primary}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hat brim creases */}
      <Path
        d="M38 42C42 36 48 35 52 38"
        stroke={COLORS.primary}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <Path
        d="M56 36C60 38 64 42 66 45"
        stroke={COLORS.primary}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <Path
        d="M33 64L71 64"
        stroke={COLORS.primary}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Red Lips */}
      <Path
        d="M44 79C47 82 50 82 52 80C54 82 57 82 60 79C57 85 47 85 44 79Z"
        fill="#DF2C2C"
      />
    </Svg>
  );

  if (showCircleBackground) {
    return (
      <View
        style={[
          styles.circleContainer,
          {
            width: size * 1.3,
            height: size * 1.3,
            borderRadius: (size * 1.3) / 2,
          },
        ]}
      >
        {content}
      </View>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  circleContainer: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
});
