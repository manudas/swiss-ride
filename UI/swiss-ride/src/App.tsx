import './App.scss';
import Home from './components/home/Home';
import AppMenu from './components/menu/Menu';
import TranslucentBackground from './components/translucent-background/TranslucentBackground';

function App() {
  return (
    <div className="App">
      <TranslucentBackground>
        <AppMenu />
        <Home />
      </TranslucentBackground>
    </div>
  );
}

export default App;
