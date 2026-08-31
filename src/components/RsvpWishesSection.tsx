import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Heart, MessageSquare, CheckCircle, HelpCircle, XCircle, Users, Sparkles, Flower2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GuestWish } from '../types/wedding';
import { sampleInitialWishes } from '../data/defaultWeddingData';
import { BotanicalDivider, WashiTape, BotanicalCorner } from './botanical/BotanicalDecorations';

interface RsvpWishesSectionProps {
  initialGuestName?: string;
}

const STORAGE_KEY = 'wedding_wishes_template_03';

export const RsvpWishesSection: React.FC<RsvpWishesSectionProps> = ({ initialGuestName = '' }) => {
  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return sampleInitialWishes;
  });

  const [name, setName] = useState(initialGuestName);
  const [attendance, setAttendance] = useState<'hadir' | 'tidak_hadir' | 'ragu'>('hadir');
  const [guestCount, setGuestCount] = useState<number>(2);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (initialGuestName && !name) {
      setName(initialGuestName);
    }
  }, [initialGuestName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);

    const newWish: GuestWish = {
      id: 'wish-' + Date.now(),
      name: name.trim(),
      attendance,
      guestCount: attendance === 'hadir' ? guestCount : 0,
      message: message.trim(),
      timestamp: 'Baru saja',
      avatarSeed: (wishes.length % 5) + 1,
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    // Confetti celebration
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#7D9080', '#C48B90', '#F3ECE2', '#A3B899'],
      });
    } catch {
      // ignore
    }

    setIsSubmitting(false);
    setSubmittedSuccess(true);
    setMessage('');
    setTimeout(() => setSubmittedSuccess(false), 5000);
  };

  const getAttendanceBadge = (status: 'hadir' | 'tidak_hadir' | 'ragu') => {
    switch (status) {
      case 'hadir':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EBF0E9] text-[#586B5B] text-[10px] font-medium border border-[#A3B899]">
            <CheckCircle className="w-3 h-3 text-[#7D9080]" />
            Hadir
          </span>
        );
      case 'tidak_hadir':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF0F1] text-[#B47379] text-[10px] font-medium border border-[#DFAEB3]">
            <XCircle className="w-3 h-3 text-[#C48B90]" />
            Berhalangan
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF7F2] text-[#8C7E72] text-[10px] font-medium border border-[#D6CABA]">
            <HelpCircle className="w-3 h-3 text-[#8C7E72]" />
            Masih Ragu
          </span>
        );
    }
  };

  return (
    <section id="rsvp" className="relative py-16 sm:py-24 px-4 bg-[#F5EFEB]/60">
      <BotanicalCorner position="top-left" className="absolute top-0 left-0 w-36 h-36 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-right" className="absolute bottom-0 right-0 w-36 h-36 text-[#7D9080]/30" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-1">
            RSVP &amp; Best Wishes
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
            Konfirmasi Kehadiran &amp; Doa Restu
          </h2>
          <p className="font-pinyon text-2xl sm:text-3xl text-[#C48B90] mt-1">
            Leave a note in our guestbook
          </p>
          <BotanicalDivider className="w-44 h-6 mx-auto mt-3 text-[#7D9080]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* RSVP Form Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7 paper-card border border-[#D6CABA] relative shadow-md"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
              <WashiTape variant="rose" angle={-1.5} className="w-24 h-5" />
            </div>

            <h3 className="font-serif text-xl font-semibold text-[#2C2825] mb-1">
              Buku Tamu &amp; RSVP
            </h3>
            <p className="text-xs text-[#6B625B] mb-5">
              Mohon konfirmasikan kehadiran Anda untuk membantu kami mempersiapkan jamuan terbaik.
            </p>

            {submittedSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 rounded-xl bg-[#EBF0E9] border border-[#A3B899] text-xs text-[#586B5B] flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4 shrink-0 text-[#7D9080]" />
                <span>Terima kasih! Doa dan konfirmasi kehadiran Anda telah tersimpan.</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#586B5B] uppercase tracking-wider mb-1">
                  Nama Anda
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Budi Santoso & Keluarga"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#D6CABA] text-sm text-[#2C2825] focus:outline-hidden focus:ring-2 focus:ring-[#7D9080] transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#586B5B] uppercase tracking-wider mb-1">
                  Konfirmasi Kehadiran
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setAttendance('hadir')}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      attendance === 'hadir'
                        ? 'bg-[#7D9080] text-white border-[#7D9080] shadow-xs'
                        : 'bg-[#FAF7F2] text-[#6B625B] border-[#D6CABA] hover:bg-[#EAE1D2]'
                    }`}
                  >
                    Hadir
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance('tidak_hadir')}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      attendance === 'tidak_hadir'
                        ? 'bg-[#C48B90] text-white border-[#C48B90] shadow-xs'
                        : 'bg-[#FAF7F2] text-[#6B625B] border-[#D6CABA] hover:bg-[#EAE1D2]'
                    }`}
                  >
                    Tidak Hadir
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance('ragu')}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      attendance === 'ragu'
                        ? 'bg-[#8C7E72] text-white border-[#8C7E72] shadow-xs'
                        : 'bg-[#FAF7F2] text-[#6B625B] border-[#D6CABA] hover:bg-[#EAE1D2]'
                    }`}
                  >
                    Masih Ragu
                  </button>
                </div>
              </div>

              {attendance === 'hadir' && (
                <div>
                  <label className="block text-[11px] font-semibold text-[#586B5B] uppercase tracking-wider mb-1">
                    Jumlah Tamu
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#D6CABA] text-sm text-[#2C2825] focus:outline-hidden focus:ring-2 focus:ring-[#7D9080]"
                  >
                    <option value={1}>1 Orang</option>
                    <option value={2}>2 Orang</option>
                    <option value={3}>3 Orang</option>
                    <option value={4}>4 Orang</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold text-[#586B5B] uppercase tracking-wider mb-1">
                  Ucapan &amp; Doa Restu
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan ucapan dan doa hangat untuk kedua mempelai..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#D6CABA] text-sm text-[#2C2825] focus:outline-hidden focus:ring-2 focus:ring-[#7D9080] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-[#7D9080] hover:bg-[#586B5B] text-white font-sans text-xs uppercase tracking-wider font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim Doa &amp; Konfirmasi</span>
              </button>
            </form>
          </motion.div>

          {/* Guestbook Feed Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-white/90 rounded-2xl p-6 sm:p-7 paper-card border border-[#D6CABA] relative shadow-md"
          >
            <div className="absolute -top-3 right-8 z-10">
              <WashiTape variant="sage" angle={1} className="w-24 h-5" />
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#2C2825]">
                  Untaian Doa Sahabat &amp; Keluarga
                </h3>
                <p className="text-xs text-[#7D9080] font-medium mt-0.5">
                  Total {wishes.length} Doa Terkirim
                </p>
              </div>
              <Flower2 className="w-6 h-6 text-[#C48B90]/60" />
            </div>

            {/* Wishes Scrollable List */}
            <div className="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {wishes.map((w) => (
                  <motion.div
                    key={w.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="p-4 rounded-xl bg-[#FAF7F2] border border-[#EAE1D2] relative"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#7D9080]/15 text-[#586B5B] flex items-center justify-center font-serif font-bold text-xs border border-[#7D9080]/30">
                          {w.name[0]?.toUpperCase() || 'W'}
                        </div>
                        <div>
                          <h5 className="font-serif text-sm font-semibold text-[#2C2825]">
                            {w.name}
                          </h5>
                          <span className="text-[10px] text-[#7D9080]">
                            {w.timestamp}
                          </span>
                        </div>
                      </div>

                      <div>{getAttendanceBadge(w.attendance)}</div>
                    </div>

                    <p className="font-sans text-xs text-[#4A403A] leading-relaxed mt-2 italic pl-9">
                      &ldquo;{w.message}&rdquo;
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
