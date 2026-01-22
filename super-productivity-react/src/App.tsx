import './i18n';
import StoreProvider from './providers/StoreProvider';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ConfigProvider } from './contexts/ConfigContext';
import { PlatformProvider } from './contexts/PlatformContext';
import AppRouter from './router';

function App() {
  return (
    <StoreProvider>
      <PlatformProvider>
        <ConfigProvider>
          <LanguageProvider>
            <ThemeProvider>
              <AppRouter />
            </ThemeProvider>
          </LanguageProvider>
        </ConfigProvider>
      </PlatformProvider>
    </StoreProvider>
  );
}

export default App;
