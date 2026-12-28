/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  BlogArticle,
  CATALOG_ITEMS,
  CatalogItem,
  PageRoute,
} from './data/catalog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { EstimateModal } from './components/EstimateModal';
import { ArticleModal } from './components/ArticleModal';
import { HomePage } from './pages/HomePage';
import { DetailPage } from './pages/DetailPage';
import { ExportsPage } from './pages/ExportsPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [selectedItem, setSelectedItem] = useState<CatalogItem>(CATALOG_ITEMS[0]);
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [estimatePreselect, setEstimatePreselect] = useState<string | undefined>(
    undefined
  );
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const handleNavigate = (route: PageRoute, sectionId?: string) => {
    setActiveRoute(route);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectItem = (item: CatalogItem) => {
    setSelectedItem(item);
    setActiveRoute('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEstimate = (preselectName?: string) => {
    setEstimatePreselect(preselectName);
    setEstimateOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F2ED] text-[#1B221D]">
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onSelectItem={handleSelectItem}
        onOpenEstimate={handleOpenEstimate}
      />

      <div className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            onSelectItem={handleSelectItem}
            onNavigate={handleNavigate}
            onOpenEstimate={handleOpenEstimate}
            onOpenArticle={setActiveArticle}
          />
        )}

        {activeRoute === 'detail' && (
          <DetailPage
            item={selectedItem}
            onSelectItem={handleSelectItem}
            onNavigate={handleNavigate}
            onOpenEstimate={handleOpenEstimate}
          />
        )}

        {activeRoute === 'exports' && <ExportsPage />}

        {activeRoute === 'contact' && <ContactPage />}
      </div>

      <Footer
        onNavigate={handleNavigate}
        onSelectItem={handleSelectItem}
        onOpenEstimate={handleOpenEstimate}
      />

      <EstimateModal
        isOpen={estimateOpen}
        preselectedItem={estimatePreselect}
        onClose={() => setEstimateOpen(false)}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onOpenEstimate={handleOpenEstimate}
      />
    </div>
  );
}
