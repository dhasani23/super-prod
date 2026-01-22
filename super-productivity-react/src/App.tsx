import StoreProvider from './providers/StoreProvider';

function App() {
  return (
    <StoreProvider>
      <div className="App">
        <h1>Super Productivity - React Migration</h1>
        <p>Application initialized successfully</p>
        <p>Redux Store configured with DevTools enabled</p>
      </div>
    </StoreProvider>
  );
}

export default App;
