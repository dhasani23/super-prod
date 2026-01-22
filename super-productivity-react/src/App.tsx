import './i18n';
import StoreProvider from './providers/StoreProvider';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ConfigProvider } from './contexts/ConfigContext';
import { PlatformProvider } from './contexts/PlatformContext';

function App() {
  return (
    <StoreProvider>
      <PlatformProvider>
        <ConfigProvider>
          <LanguageProvider>
            <ThemeProvider>
              <div className="App">
                <h1>Super Productivity - React Migration</h1>
                <p>Application initialized successfully</p>
                <p>Redux Store configured with DevTools enabled</p>
                <p>Context providers: Platform, Config, Language, Theme</p>
              </div>
            </ThemeProvider>
          </LanguageProvider>
        </ConfigProvider>
      </PlatformProvider>
    </StoreProvider>
  );
}

export default App;
