import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import ResearchDialogues from './pages/ResearchDialogues';
import ExcellenceSpotlight from './pages/ExcellenceSpotlight';
import DiasporaVoices from './pages/DiasporaVoices';
import Archive from './pages/Archive';
import GetInvolved from './pages/GetInvolved';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="research" element={<ResearchDialogues />} />
        <Route path="excellence" element={<ExcellenceSpotlight />} />
        <Route path="diaspora" element={<DiasporaVoices />} />
        <Route path="archive" element={<Archive />} />
        <Route path="get-involved" element={<GetInvolved />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-heading text-6xl font-bold text-alkebulan-gold mb-4">404</h1>
        <p className="text-xl text-alkebulan-gray mb-6">Page not found</p>
        <a href="/" className="text-alkebulan-gold font-medium hover:underline">← Return Home</a>
      </div>
    </div>
  );
}
