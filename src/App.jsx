import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AboutPage from './components/pages/AboutPage';
import HomePage from './components/pages/HomePage';
import NotFoundPage from './components/pages/NotFoundPage';
import PortfolioDetailPage from './components/pages/PortfolioDetailPage';
import PortfolioPage from './components/pages/PortfolioPage';
import ReviewsPage from './components/pages/ReviewsPage';
import ScrollManager from './components/ui/ScrollManager';

const App = () => (
  <BrowserRouter>
    <ScrollManager />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/portfolio/:id" element={<PortfolioDetailPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/reviews" element={<ReviewsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
