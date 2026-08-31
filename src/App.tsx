import React, { useState, useEffect } from 'react';
import { initialWeddingData } from './data/defaultWeddingData';
import { WeddingData } from './types/wedding';
import { OpeningScreen } from './components/OpeningScreen';
import { IntroSection } from './components/IntroSection';
import { CoupleSection } from './components/CoupleSection';
import { QuoteSection } from './components/QuoteSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { LoveStorySection } from './components/LoveStorySection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { RsvpWishesSection } from './components/RsvpWishesSection';
import { WeddingGiftSection } from './components/WeddingGiftSection';
import { ClosingSection } from './components/ClosingSection';
import { Navigation } from './components/Navigation';
import { MusicPlayer } from './components/MusicPlayer';
import { CustomizerDrawer } from './components/CustomizerDrawer';

export default function App() {
  const [weddingData, setWeddingData] = useState<WeddingData>(initialWeddingData);
  const [isOpened, setIsOpened] = useState(false);
  const [guestName, setGuestName] = useState('Fajar Rahmatulloh & Rekan');

  // Extract recipient from URL search parameter (e.g., ?to=Fajar+Rahmatulloh or ?u=...)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const to = params.get('to') || params.get('u') || params.get('nama');
      if (to) {
        setGuestName(to.replace(/\+/g, ' '));
      }
    } catch {
      // Ignore if URLSearchParams is unavailable
    }
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    // Smooth scroll to top of main journal
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const handleResetCover = () => {
    setIsOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C2825] relative selection:bg-[#DFAEB3] selection:text-[#2C2825] overflow-x-hidden font-sans">
      {/* Cover / Opening Screen */}
      <OpeningScreen
        data={weddingData}
        guestName={guestName}
        onOpen={handleOpenInvitation}
        isOpen={isOpened}
      />

      {/* Main Journal Content (Visible upon open) */}
      <main className="relative max-w-4xl mx-auto w-full pb-24">
        {/* Intro Section */}
        <IntroSection data={weddingData} />

        {/* Mempelai (Couple Polaroids) */}
        <CoupleSection data={weddingData} />

        {/* Ayat / Scripture / Romantic Quote */}
        <QuoteSection
          data={weddingData}
          onUpdateQuote={(newId) =>
            setWeddingData((prev) => ({ ...prev, activeQuoteId: newId }))
          }
        />

        {/* Real-time Countdown & Save The Date */}
        <CountdownSection data={weddingData} />

        {/* Akad & Resepsi Events */}
        <EventsSection data={weddingData} />

        {/* Love Story: Garden Journey Timeline */}
        <LoveStorySection data={weddingData} />

        {/* Gallery: Botanical Scrapbook */}
        <GallerySection data={weddingData} />

        {/* Venue & Location */}
        <LocationSection data={weddingData} />

        {/* RSVP & Guestbook Wishes */}
        <RsvpWishesSection initialGuestName={guestName} />

        {/* Wedding Gift / Digital Angpao */}
        <WeddingGiftSection data={weddingData} />

        {/* Journal Closing */}
        <ClosingSection data={weddingData} />
      </main>

      {/* Floating Bottom Scrapbook Navigation */}
      {isOpened && (
        <Navigation
          showStory={weddingData.options.showLoveStory}
          showGallery={weddingData.options.showGallery}
        />
      )}

      {/* Background Music Player */}
      <MusicPlayer data={weddingData} isUnlocked={isOpened} />

      {/* Client Customizer Drawer (For Previewing Client Changes & Testing Toggles) */}
      <CustomizerDrawer
        data={weddingData}
        onChange={setWeddingData}
        guestName={guestName}
        onGuestNameChange={setGuestName}
        onResetCover={handleResetCover}
      />
    </div>
  );
}
