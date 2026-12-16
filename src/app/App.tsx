import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout, LegacyPortfolioRedirect } from '../layouts/AppLayout';
import { DataLandscapeBackground } from '../components/background/DataLandscapeBackground';

const HomePage = lazy(() => import('../pages/HomePage').then((module) => ({ default: module.HomePage })));

export function AppRoutes() {
  return <><DataLandscapeBackground /><Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}><Routes><Route element={<AppLayout />}>
    <Route index element={<HomePage />} />
    <Route path="about" element={<LegacyPortfolioRedirect section="about" />} />
    <Route path="skills" element={<LegacyPortfolioRedirect section="skills" />} />
    <Route path="projects" element={<LegacyPortfolioRedirect section="projects" />} />
    <Route path="projects/:slug" element={<LegacyPortfolioRedirect section="projects" />} />
    <Route path="education" element={<LegacyPortfolioRedirect section="education" />} />
    <Route path="certifications" element={<LegacyPortfolioRedirect section="education" />} />
    <Route path="achievements" element={<LegacyPortfolioRedirect section="education" />} />
    <Route path="contact" element={<LegacyPortfolioRedirect section="contact" />} />
    <Route path="*" element={<LegacyPortfolioRedirect section="about" />} />
  </Route></Routes></Suspense></>;
}

export function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
