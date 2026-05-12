import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import OnboardingSlider from './components/continuebox.jsx';
import LoginScreen from './components/accoun.jsx';
import BottomNav from './components/BottomNav.jsx';
import Home from './pages/Home';
import Archive from './pages/Archive';
import Popular from './pages/Popular';
import Settings from './pages/Settings';
import { NewsProvider } from './context/NewsContext';
import { ThemeProvider } from './context/ThemeContext';
import Intro from './components/Intro';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) {
    return <Intro onFinish={() => setShowIntro(false)} />;
  }

  if (showOnboarding) {
    return <OnboardingSlider onFinish={() => setShowOnboarding(false)} />;
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <ThemeProvider>
      <NewsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/popular" element={<Popular />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
          <BottomNav />
        </BrowserRouter>
      </NewsProvider>
    </ThemeProvider>
  );
}

export default App;