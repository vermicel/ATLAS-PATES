import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { LanguageProvider } from './hooks/LanguageContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/Home/HomePage';
import { AboutPage } from './pages/About/AboutPage';
import { ProductsPage } from './pages/Products/ProductsPage';
import { ProductDetailPage } from './pages/Products/ProductDetailPage';
import { PastaPage } from './pages/Pasta/PastaPage';
import { CouscousPage } from './pages/Couscous/CouscousPage';
import { FactoryPage } from './pages/Factory/FactoryPage';
import { QualityPage } from './pages/Quality/QualityPage';
import { RecipesPage } from './pages/Recipes/RecipesPage';
import { RecipeDetailPage } from './pages/Recipes/RecipeDetailPage';
import { DistributorsPage } from './pages/Distributors/DistributorsPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { PrivacyPage } from './pages/Privacy/PrivacyPage';

/**
 * Uses HashRouter for zero-configuration GitHub Pages compatibility
 * across repository subpaths and custom domains.
 */
export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/pasta" element={<PastaPage />} />
              <Route path="/couscous" element={<CouscousPage />} />
              <Route path="/factory" element={<FactoryPage />} />
              <Route path="/quality" element={<QualityPage />} />
              <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/recipes/:slug" element={<RecipeDetailPage />} />
              <Route path="/distributors" element={<DistributorsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
