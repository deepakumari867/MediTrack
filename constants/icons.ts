import type { SymbolViewProps } from 'expo-symbols';

type PlatformSymbol = Extract<SymbolViewProps['name'], { ios?: unknown }>;

/**
 * Semantic cross-platform icon registry using `expo-symbols`.
 * iOS renders native SF Symbols; Android and Web render Material Symbols.
 */
export const AppIcons = {
  home: { ios: 'house', android: 'home', web: 'home' },
  homeFilled: { ios: 'house.fill', android: 'home', web: 'home' },
  pill: { ios: 'pills', android: 'pill', web: 'pill' },
  pillFilled: { ios: 'pills.fill', android: 'medication', web: 'medication' },
  bell: { ios: 'bell', android: 'notifications', web: 'notifications' },
  bellFilled: { ios: 'bell.fill', android: 'notifications_active', web: 'notifications_active' },
  bellOff: { ios: 'bell.slash', android: 'notifications_off', web: 'notifications_off' },
  heart: { ios: 'heart', android: 'favorite', web: 'favorite' },
  heartFilled: { ios: 'heart.fill', android: 'ecg_heart', web: 'ecg_heart' },
  profile: { ios: 'person', android: 'person', web: 'person' },
  profileFilled: { ios: 'person.fill', android: 'person', web: 'person' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  checkCircle: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  closeCircle: { ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' },
  clock: { ios: 'clock', android: 'schedule', web: 'schedule' },
  alarm: { ios: 'alarm', android: 'alarm', web: 'alarm' },
  calendar: { ios: 'calendar', android: 'calendar_today', web: 'calendar_today' },
  plus: { ios: 'plus', android: 'add', web: 'add' },
  arrowRight: { ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' },
  arrowLeft: { ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' },
  chevronRight: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  eye: { ios: 'eye', android: 'visibility', web: 'visibility' },
  eyeOff: { ios: 'eye.slash', android: 'visibility_off', web: 'visibility_off' },
  mail: { ios: 'envelope', android: 'mail', web: 'mail' },
  lock: { ios: 'lock', android: 'lock', web: 'lock' },
  drop: { ios: 'drop.fill', android: 'water_drop', web: 'water_drop' },
  weight: { ios: 'scalemass', android: 'monitor_weight', web: 'monitor_weight' },
  pulse: { ios: 'waveform.path.ecg', android: 'monitor_heart', web: 'monitor_heart' },
  bloodPressure: { ios: 'heart.text.square', android: 'blood_pressure', web: 'blood_pressure' },
  glucose: { ios: 'drop', android: 'glucose', web: 'glucose' },
  settings: { ios: 'gearshape', android: 'settings', web: 'settings' },
  shield: { ios: 'checkmark.shield', android: 'health_and_safety', web: 'health_and_safety' },
  help: { ios: 'questionmark.circle', android: 'help', web: 'help' },
  logout: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  edit: { ios: 'pencil', android: 'edit', web: 'edit' },
  doctor: { ios: 'stethoscope', android: 'stethoscope', web: 'stethoscope' },
  hospital: { ios: 'cross.case', android: 'local_hospital', web: 'local_hospital' },
  document: { ios: 'doc.text', android: 'description', web: 'description' },
  phone: { ios: 'phone', android: 'phone', web: 'phone' },
  warning: { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' },
  food: { ios: 'fork.knife', android: 'restaurant', web: 'restaurant' },
  sun: { ios: 'sun.max', android: 'wb_sunny', web: 'wb_sunny' },
  moon: { ios: 'moon', android: 'bedtime', web: 'bedtime' },
  refresh: { ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' },
  trash: { ios: 'trash', android: 'delete', web: 'delete' },
  analytics: { ios: 'chart.line.uptrend.xyaxis', android: 'analytics', web: 'analytics' },
  trendUp: { ios: 'arrow.up.right', android: 'trending_up', web: 'trending_up' },
  trendDown: { ios: 'arrow.down.right', android: 'trending_down', web: 'trending_down' },
} as const satisfies Record<string, PlatformSymbol>;

export type AppIconName = keyof typeof AppIcons;
