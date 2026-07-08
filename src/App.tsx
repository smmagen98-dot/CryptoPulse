// @ts-ignore
import './styles/global.css';
import { Header } from './layout/Header/Header';
import { Hero } from './features/Hero/Hero';
import { CryptoTracker } from './features/CryptoTracker/CryptoTracker';
import { Converter } from './features/Converter/Converter';
import { Features } from './components/Features/Features'; // Импортируем преимущества
import { Footer } from './layout/Footer/Footer'; // Импортируем подвал

function App() {
  return (
    <div>
      <Header />
      <main style={{ marginTop: 'var(--header-height, 80px)' }}>
        <Hero />
        <CryptoTracker />
        <Features />
        <Converter />
      </main>
      <Footer />
    </div>
  );
}

export default App;