/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OwnerInboxModal } from './components/OwnerInboxModal';
import { SpecialsSection } from './components/SpecialsSection';
import { MenuCategoryId } from './data/cafeData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>('all');
  const [ownerInboxOpen, setOwnerInboxOpen] = useState(false);

  const handleExploreCategory = (category: MenuCategoryId) => {
    setActiveCategory(category);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#231710]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <MenuSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <SpecialsSection onExploreCategory={handleExploreCategory} />
        <GallerySection />
        <ContactSection onOpenOwnerInbox={() => setOwnerInboxOpen(true)} />
      </main>
      <Footer onOpenOwnerInbox={() => setOwnerInboxOpen(true)} />
      <OwnerInboxModal
        isOpen={ownerInboxOpen}
        onClose={() => setOwnerInboxOpen(false)}
      />
    </div>
  );
}
