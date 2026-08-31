import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, X, RefreshCw, Eye, Sparkles, Check, Download, Upload, Sliders, User, Calendar, Music, BookOpen, Image as ImageIcon } from 'lucide-react';
import { WeddingData } from '../types/wedding';
import { initialWeddingData } from '../data/defaultWeddingData';

interface CustomizerDrawerProps {
  data: WeddingData;
  onChange: (newData: WeddingData) => void;
  guestName: string;
  onGuestNameChange: (newName: string) => void;
  onResetCover: () => void;
}

export const CustomizerDrawer: React.FC<CustomizerDrawerProps> = ({
  data,
  onChange,
  guestName,
  onGuestNameChange,
  onResetCover,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'mempelai' | 'acara' | 'options' | 'guest'>('options');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleOption = (key: keyof WeddingData['options']) => {
    onChange({
      ...data,
      options: {
        ...data.options,
        [key]: !data.options[key],
      },
    });
    showToast(`Pengaturan '${String(key)}' diperbarui`);
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `wedding_config_${data.groom.nickname}_${data.bride.nickname}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Konfigurasi JSON berhasil diunduh!");
  };

  const handleResetToDefault = () => {
    if (window.confirm("Kembalikan data template ke pengaturan awal Ahmad & Aisyah?")) {
      onChange(initialWeddingData);
      onGuestNameChange("Fajar Rahmatulloh & Partner");
      showToast("Data direset ke default template 03");
    }
  };

  return (
    <>
      {/* Floating Trigger Button (Top-Right subtle badge) */}
      <button
        id="btn-template-settings"
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 z-40 flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#D6CABA] text-[#586B5B] hover:text-[#2C2825] hover:bg-[#FAF7F2] text-xs font-sans font-medium shadow-md transition-all cursor-pointer group"
        title="Sesuaikan Data Pelanggan / Fitur Template"
      >
        <Sliders className="w-3.5 h-3.5 text-[#7D9080] group-hover:rotate-45 transition-transform" />
        <span className="hidden sm:inline">Data &amp; Fitur Template</span>
      </button>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Slide-out Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-[#FAF7F2] paper-texture shadow-2xl border-l border-[#D6CABA] flex flex-col z-10"
            >
              {/* Drawer Header */}
              <div className="p-4 sm:p-5 bg-white border-b border-[#D6CABA] flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#2C2825]">
                    Template 03: Garden Romance
                  </h3>
                  <p className="text-[11px] text-[#7D9080]">
                    Data Editor &amp; Section Toggles (PRD Spec)
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-[#6B625B] hover:text-[#2C2825] hover:bg-[#FAF7F2]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tab Navigation */}
              <div className="flex border-b border-[#D6CABA] bg-white px-2 text-xs">
                <button
                  onClick={() => setActiveTab('options')}
                  className={`flex-1 py-2.5 px-2 text-center font-medium border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'options'
                      ? 'border-[#7D9080] text-[#586B5B]'
                      : 'border-transparent text-[#6B625B] hover:text-[#2C2825]'
                  }`}
                >
                  Fitur Section
                </button>
                <button
                  onClick={() => setActiveTab('mempelai')}
                  className={`flex-1 py-2.5 px-2 text-center font-medium border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'mempelai'
                      ? 'border-[#7D9080] text-[#586B5B]'
                      : 'border-transparent text-[#6B625B] hover:text-[#2C2825]'
                  }`}
                >
                  Mempelai
                </button>
                <button
                  onClick={() => setActiveTab('acara')}
                  className={`flex-1 py-2.5 px-2 text-center font-medium border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'acara'
                      ? 'border-[#7D9080] text-[#586B5B]'
                      : 'border-transparent text-[#6B625B] hover:text-[#2C2825]'
                  }`}
                >
                  Acara
                </button>
                <button
                  onClick={() => setActiveTab('guest')}
                  className={`flex-1 py-2.5 px-2 text-center font-medium border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'guest'
                      ? 'border-[#7D9080] text-[#586B5B]'
                      : 'border-transparent text-[#6B625B] hover:text-[#2C2825]'
                  }`}
                >
                  Tamu
                </button>
              </div>

              {/* Drawer Body Scroll */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 text-xs">
                {toastMessage && (
                  <div className="p-2.5 rounded-lg bg-[#EBF0E9] border border-[#A3B899] text-[#586B5B] font-medium flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    <span>{toastMessage}</span>
                  </div>
                )}

                {/* Section Options Tab */}
                {activeTab === 'options' && (
                  <div className="space-y-4">
                    <div className="p-3 bg-white rounded-xl border border-[#D6CABA]">
                      <h4 className="font-serif text-sm font-semibold text-[#2C2825] mb-2">
                        Tampilkan / Sembunyikan Section (PRD #24)
                      </h4>
                      <p className="text-[11px] text-[#6B625B] mb-3">
                        Jika pelanggan tidak menyediakan data, section dapat disembunyikan tanpa merusak layout.
                      </p>

                      <div className="space-y-2">
                        {[
                          { key: 'showLoveStory' as const, label: 'Love Story (Garden Journey)' },
                          { key: 'showGallery' as const, label: 'Gallery Scrapbook (6-12 Foto)' },
                          { key: 'showResepsi' as const, label: 'Detail Resepsi Pernikahan' },
                          { key: 'showQuote' as const, label: 'Ayat / Quote Jurnal' },
                          { key: 'showGift' as const, label: 'Tanda Kasih (Rekening & Kado)' },
                          { key: 'showDressCode' as const, label: 'Panduan Dress Code Busana' },
                          { key: 'showMusic' as const, label: 'Background Music Player' },
                        ].map((item) => (
                          <label
                            key={item.key}
                            className="flex items-center justify-between p-2 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE1D2]/50 cursor-pointer transition-colors"
                          >
                            <span className="font-medium text-[#2C2825]">{item.label}</span>
                            <input
                              type="checkbox"
                              checked={data.options[item.key]}
                              onChange={() => handleToggleOption(item.key)}
                              className="rounded border-[#D6CABA] text-[#7D9080] focus:ring-[#7D9080] w-4 h-4"
                            />
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-[#D6CABA] space-y-2">
                      <h4 className="font-serif text-sm font-semibold text-[#2C2825]">
                        Preview Halaman Depan
                      </h4>
                      <p className="text-[11px] text-[#6B625B]">
                        Ingin melihat kembali tampilan cover pembuka dengan animasi Buka Undangan?
                      </p>
                      <button
                        onClick={() => {
                          onResetCover();
                          setIsOpen(false);
                        }}
                        className="w-full py-2 px-3 rounded-lg bg-[#7D9080] hover:bg-[#586B5B] text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Buka Cover Pembuka (Opening Screen)</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Mempelai Tab */}
                {activeTab === 'mempelai' && (
                  <div className="space-y-4">
                    {/* Groom Input */}
                    <div className="p-3 bg-white rounded-xl border border-[#D6CABA] space-y-2">
                      <span className="text-[10px] uppercase font-bold text-[#7D9080] tracking-wider block">
                        Mempelai Pria
                      </span>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Panggilan</label>
                        <input
                          type="text"
                          value={data.groom.nickname}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              groom: { ...data.groom, nickname: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Lengkap &amp; Gelar</label>
                        <input
                          type="text"
                          value={data.groom.fullName}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              groom: { ...data.groom, fullName: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Ayah</label>
                        <input
                          type="text"
                          value={data.groom.fatherName}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              groom: { ...data.groom, fatherName: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Ibu</label>
                        <input
                          type="text"
                          value={data.groom.motherName}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              groom: { ...data.groom, motherName: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                    </div>

                    {/* Bride Input */}
                    <div className="p-3 bg-white rounded-xl border border-[#D6CABA] space-y-2">
                      <span className="text-[10px] uppercase font-bold text-[#C48B90] tracking-wider block">
                        Mempelai Wanita
                      </span>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Panggilan</label>
                        <input
                          type="text"
                          value={data.bride.nickname}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              bride: { ...data.bride, nickname: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Lengkap &amp; Gelar</label>
                        <input
                          type="text"
                          value={data.bride.fullName}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              bride: { ...data.bride, fullName: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Ayah</label>
                        <input
                          type="text"
                          value={data.bride.fatherName}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              bride: { ...data.bride, fatherName: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Ibu</label>
                        <input
                          type="text"
                          value={data.bride.motherName}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              bride: { ...data.bride, motherName: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Acara Tab */}
                {activeTab === 'acara' && (
                  <div className="space-y-4">
                    <div className="p-3 bg-white rounded-xl border border-[#D6CABA] space-y-2">
                      <span className="text-[10px] uppercase font-bold text-[#7D9080] tracking-wider block">
                        Akad Nikah
                      </span>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Tanggal Acara</label>
                        <input
                          type="text"
                          value={data.akad.date}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              akad: { ...data.akad, date: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Waktu</label>
                        <input
                          type="text"
                          value={data.akad.time}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              akad: { ...data.akad, time: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Nama Venue</label>
                        <input
                          type="text"
                          value={data.akad.venueName}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              akad: { ...data.akad, venueName: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#6B625B] mb-0.5">Alamat Lengkap</label>
                        <textarea
                          rows={2}
                          value={data.akad.address}
                          onChange={(e) =>
                            onChange({
                              ...data,
                              akad: { ...data.akad, address: e.target.value },
                            })
                          }
                          className="w-full p-2 rounded-lg bg-[#FAF7F2] border border-[#D6CABA] resize-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Tamu Tab */}
                {activeTab === 'guest' && (
                  <div className="p-3 bg-white rounded-xl border border-[#D6CABA] space-y-3">
                    <h4 className="font-serif text-sm font-semibold text-[#2C2825]">
                      Simulasi Nama Tamu Undangan
                    </h4>
                    <p className="text-[11px] text-[#6B625B]">
                      Uji coba nama tamu yang muncul pada cover pembuka (atau gunakan URL parameter <code className="bg-black/5 px-1 py-0.5 rounded text-[10px]">?to=Nama+Tamu</code>).
                    </p>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => onGuestNameChange(e.target.value)}
                      placeholder="Nama Tamu Undangan"
                      className="w-full p-2.5 rounded-lg bg-[#FAF7F2] border border-[#D6CABA] text-sm text-[#2C2825]"
                    />
                  </div>
                )}
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-4 bg-white border-t border-[#D6CABA] space-y-2">
                <button
                  onClick={handleExportJson}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#FAF7F2] hover:bg-[#EAE1D2] border border-[#D6CABA] text-[#586B5B] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Konfigurasi JSON Template</span>
                </button>

                <button
                  onClick={handleResetToDefault}
                  className="w-full py-2 px-3 rounded-xl text-[#B47379] hover:bg-[#FAF0F1] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset ke Data Awal Template 03</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
