import { useMemo } from 'react';
import { localStorageColorSchemeManager, MantineProvider } from '@mantine/core';
import { useLocalStorage } from '@mantine/hooks';
import {
  DEFAULT_THEME_SETTINGS,
  getNeutralColors,
  ThemeSettings,
  ThemeSettingsContext,
  ThemeSettingsContextValue,
} from './theme-settings';

const colorSchemeManager = localStorageColorSchemeManager({ key: 'mantine-ui-color-scheme' });

export function ThemeSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useLocalStorage<ThemeSettings>({
    key: 'mantine-ui-theme-settings',
    defaultValue: DEFAULT_THEME_SETTINGS,
  });

  const theme = useMemo(
    () => ({ primaryColor: settings.primaryColor, colors: getNeutralColors(settings) }),
    [settings]
  );
  const value = useMemo<ThemeSettingsContextValue>(
    () => ({
      settings,
      setPrimaryColor: (primaryColor) => setSettings((prev) => ({ ...prev, primaryColor })),
      setNeutralTint: (neutralTint) => setSettings((prev) => ({ ...prev, neutralTint })),
      setMixWithPrimary: (mixWithPrimary) => setSettings((prev) => ({ ...prev, mixWithPrimary })),
      setMixStrength: (mixStrength) => setSettings((prev) => ({ ...prev, mixStrength })),
      reset: () => setSettings(DEFAULT_THEME_SETTINGS),
    }),
    [settings, setSettings]
  );

  return (
    <ThemeSettingsContext.Provider value={value}>
      <MantineProvider
        theme={theme}
        defaultColorScheme="auto"
        colorSchemeManager={colorSchemeManager}
      >
        {children}
      </MantineProvider>
    </ThemeSettingsContext.Provider>
  );
}
