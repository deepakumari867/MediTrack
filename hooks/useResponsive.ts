import { useWindowDimensions } from 'react-native';

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isSmallPhone = width < 360;
  const isTablet = width >= 768;
  const isWideWeb = width >= 1024;
  const horizontalPadding = isSmallPhone ? 14 : isTablet ? 28 : 20;

  return {
    width,
    height,
    isSmallPhone,
    isTablet,
    isWideWeb,
    horizontalPadding,
  };
}
