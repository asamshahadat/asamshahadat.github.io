import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ComingPage from './components/pages/ComingPage';
import HomePage from './components/pages/HomePage';
import PortfolioDetailPage from './components/pages/PortfolioDetailPage';
import PortfolioPage from './components/pages/PortfolioPage';
import ScrollManager from './components/ui/ScrollManager';

const App = () => (
  <BrowserRouter>
    <ScrollManager />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/portfolio/:id" element={<PortfolioDetailPage />} />
      <Route path="*" element={<ComingPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
