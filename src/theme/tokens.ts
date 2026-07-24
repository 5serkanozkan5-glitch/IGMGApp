import { createTokens } from '@tamagui/core';
import colors from './colors';
import Radius from './radius';
import Spacing from './spacing';

export const tokens = createTokens({
  color: {
    ...colors,
  },

  space: {
    0: 0,
    ...Spacing,
    true: Spacing.md,
  },

  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 30,
    true: 16,
  },

  radius: {
    ...Radius,
  },

  zIndex: {
    xs: 0,
    sm: 10,
    md: 20,
    lg: 30,
    true: 20,
  },
});
