import React from 'react';
import Svg, { Circle, Path, Line, Rect, Polyline } from 'react-native-svg';
import { theme } from '../theme';

export const SearchIcon = ({ size = 15, color = '#999' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
    <Circle cx="11" cy="11" r="8" />
    <Line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Svg>
);

export const AvatarIcon = ({ size = 22, color = 'white' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Circle cx="12" cy="8" r="4" />
    <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </Svg>
);

export const EditIcon = ({ size = 17, color = theme.colors.blue }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </Svg>
);

export const CalendarIcon = ({ size = 16, color = theme.colors.blue }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <Rect x="3" y="4" width="18" height="18" rx="2" />
    <Line x1="16" y1="2" x2="16" y2="6" />
    <Line x1="8" y1="2" x2="8" y2="6" />
    <Line x1="3" y1="10" x2="21" y2="10" />
  </Svg>
);

export const ClockIcon = ({ size = 16, color = theme.colors.blue }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <Circle cx="12" cy="12" r="10" />
    <Polyline points="12,6 12,12 16,14" />
  </Svg>
);

export const TruckIcon = ({ size = 20, color = theme.colors.blue }) => (
  <Svg width={size} height={size} viewBox="0 0 24 16" fill="none" stroke={color} strokeWidth="2">
    <Rect x="1" y="2" width="14" height="10" rx="1" />
    <Path d="M15 5h4l3 5v4h-7V5z" />
    <Circle cx="5" cy="14" r="2" />
    <Circle cx="19" cy="14" r="2" />
  </Svg>
);

export const UserIcon = ({ size = 16, color = theme.colors.blue }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <Circle cx="12" cy="8" r="4" />
    <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </Svg>
);

export const MoneyIcon = ({ size = 16, color = theme.colors.blue }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.09V20h-2v-1.93c-1.71-.36-3.16-1.46-3.27-3.4H9.7c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2v1.95c1.86.45 2.79 1.86 2.85 3.39h-1.73c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" />
  </Svg>
);

export const ContainerIcon = ({ size = 16, color = theme.colors.blue }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <Path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <Polyline points="3.27,6.96 12,12.01 20.73,6.96" />
    <Line x1="12" y1="22.08" x2="12" y2="12" />
  </Svg>
);

export const CloseIcon = ({ size = 16, color = 'currentColor' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
    <Line x1="18" y1="6" x2="6" y2="18" />
    <Line x1="6" y1="6" x2="18" y2="18" />
  </Svg>
);

export const PlusIcon = ({ size = 16, color = 'currentColor' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2">
    <Line x1="12" y1="5" x2="12" y2="19" />
    <Line x1="5" y1="12" x2="19" y2="12" />
  </Svg>
);
