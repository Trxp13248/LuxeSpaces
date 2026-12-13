import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LuxeProvider } from '@/lib/LuxeContext';
import PageNotFound from '@/lib/PageNotFound';
import Home from '@/pages/Home';
import ScrollToTop from '@/components/ScrollToTop';

export default function App() {
  return (
    <LuxeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </LuxeProvider>
  );
}
