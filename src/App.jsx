import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { CinematicIntro, SectionTransition } from './components/CinematicMotion';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ShopByCategory from './components/ShopByCategory';
import ProductCatalog from './components/ProductCatalog';
import ProductHighlights from './components/ProductHighlights';
import SeasonalBanner from './components/SeasonalBanner';
import {
  AgeCollectionSection,
  FabricCraftPromise,
  FaqAccordion,
  MixMatchBundles,
} from './components/ExtraSections';
import {
  GiftStudioSection,
  OccasionMoodSection,
  PastelMarqueeRibbon,
  StyleQuizSection,
} from './components/InteractiveStorySections';
import {
  FeaturedBrands,
  InfoModal,
  InstagramGallery,
  Newsletter,
  RecentlyViewed,
  Testimonials,
} from './components/ShowcaseSections';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchOverlay from './components/SearchOverlay';
import CheckoutModal from './components/CheckoutModal';
import FloatingActions from './components/FloatingActions';
import ToastContainer from './components/ToastContainer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <CinematicIntro />
        <AnnouncementBar />
        <Navbar />

        <main>
          <HeroSection />
          <PastelMarqueeRibbon />
          <SectionTransition>
            <ShopByCategory />
          </SectionTransition>
          <SectionTransition>
            <OccasionMoodSection />
          </SectionTransition>
          <SectionTransition>
            <AgeCollectionSection />
          </SectionTransition>
          <SectionTransition>
            <ProductCatalog />
          </SectionTransition>
          <SectionTransition>
            <StyleQuizSection />
          </SectionTransition>
          <SectionTransition>
            <SeasonalBanner />
          </SectionTransition>
          <SectionTransition>
            <MixMatchBundles />
          </SectionTransition>
          <SectionTransition>
            <ProductHighlights />
          </SectionTransition>
          <SectionTransition>
            <GiftStudioSection />
          </SectionTransition>
          <SectionTransition>
            <FabricCraftPromise />
          </SectionTransition>
          <RecentlyViewed />
          <SectionTransition>
            <FeaturedBrands />
          </SectionTransition>
          <SectionTransition>
            <Testimonials />
          </SectionTransition>
          <SectionTransition>
            <InstagramGallery />
          </SectionTransition>
          <SectionTransition>
            <FaqAccordion />
          </SectionTransition>
          <SectionTransition>
            <Newsletter />
          </SectionTransition>
        </main>

        <Footer />

        {/* Interactive Overlays & Floating Controls */}
        <QuickViewModal />
        <CartDrawer />
        <WishlistDrawer />
        <SearchOverlay />
        <CheckoutModal />
        <InfoModal />
        <FloatingActions />
        <ToastContainer />
      </StoreProvider>
    </MotionConfig>
  );
}
