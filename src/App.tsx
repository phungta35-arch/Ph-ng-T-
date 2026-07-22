import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { VillageIntroSection } from './components/VillageIntroSection';
import { InteractiveSpotMap } from './components/InteractiveSpotMap';
import { CulturalHeritageSection } from './components/CulturalHeritageSection';
import { LocalProductsSection } from './components/LocalProductsSection';
import { EconomicSection } from './components/EconomicSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { GuestbookSection } from './components/GuestbookSection';
import { TravelGuideSection } from './components/TravelGuideSection';
import { BookingContactSection } from './components/BookingContactSection';
import { Footer } from './components/Footer';
import { AiAssistantModal } from './components/AiAssistantModal';
import { EditInfoModal } from './components/EditInfoModal';
import { VILLAGE_INFO } from './data/villageData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('gioithieu');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('son_thanh_theme') === 'dark';
  });
  const [aiChatOpen, setAiChatOpen] = useState<boolean>(false);
  const [editInfoOpen, setEditInfoOpen] = useState<boolean>(false);
  const [selectedSpotForBooking, setSelectedSpotForBooking] = useState<string>('');

  const [villageInfo, setVillageInfo] = useState<typeof VILLAGE_INFO>(() => {
    const saved = localStorage.getItem('son_thanh_village_info');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return VILLAGE_INFO;
      }
    }
    return VILLAGE_INFO;
  });

  useEffect(() => {
    localStorage.setItem('son_thanh_village_info', JSON.stringify(villageInfo));
  }, [villageInfo]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('son_thanh_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('son_thanh_theme', 'light');
    }
  }, [isDarkMode]);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingClick = (spotName?: string) => {
    if (spotName) {
      setSelectedSpotForBooking(spotName);
    }
    handleNavigate('lienhe');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 antialiased selection:bg-emerald-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenAiChat={() => setAiChatOpen(true)}
        onOpenBookingModal={() => handleBookingClick()}
        onOpenEditInfo={() => setEditInfoOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        villageInfo={villageInfo}
      />

      {/* Hero Banner */}
      <HeroBanner
        onExploreClick={() => handleNavigate('diemden')}
        onBookingClick={() => handleBookingClick()}
        onOpenAiChat={() => setAiChatOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Giới thiệu */}
        <VillageIntroSection onOpenBooking={() => handleBookingClick()} />

        {/* Điểm du lịch & Check-in */}
        <InteractiveSpotMap onSelectSpotForBooking={(spotName) => handleBookingClick(spotName)} />

        {/* Văn hóa bản sắc */}
        <CulturalHeritageSection />

        {/* Đặc sản OCOP */}
        <LocalProductsSection />

        {/* Kinh tế & Đổi mới */}
        <EconomicSection />

        {/* Lễ hội & Sự kiện */}
        <EventsSection />

        {/* Thư viện ảnh */}
        <GallerySection />

        {/* Cẩm nang & Hướng dẫn di chuyển */}
        <TravelGuideSection />

        {/* Cảm nhận du khách & Sổ tay */}
        <GuestbookSection />

        {/* Liên hệ & Đặt homestay */}
        <BookingContactSection initialSpotName={selectedSpotForBooking} />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleBookingClick()}
        onOpenEditInfo={() => setEditInfoOpen(true)}
      />

      {/* AI Assistant Modal */}
      <AiAssistantModal
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
      />

      {/* Edit Info Modal */}
      <EditInfoModal
        isOpen={editInfoOpen}
        onClose={() => setEditInfoOpen(false)}
        villageInfo={villageInfo}
        onSaveInfo={(newInfo) => setVillageInfo(newInfo)}
      />

    </div>
  );
}
