export const dataLandscapeConfig = {
  animationSpeed: 0.45,
  backgroundIntensity: 0.5,
  waveAmplitude: 0.52,
  perspectiveStrength: 0.78,
  glowIntensity: 0.32,
  mouseResponse: 0.14,
  maxDevicePixelRatio: 1.5,
  targetFrameRate: 30,
  mouseInteraction: true,
  colors: {
    primaryBackground: '#100A19',
    secondaryBackground: '#170F24',
    grid: '#A78BFA',
    highlight: '#C084FC',
    ambient: '#8B5CF6',
  },
  gridDensity: {
    desktop: { columns: 52, rows: 23 },
    tablet: { columns: 38, rows: 18 },
    mobile: { columns: 25, rows: 13 },
  },
} as const;
