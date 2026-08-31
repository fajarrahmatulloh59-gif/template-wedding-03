import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Bell, CheckCircle2, Heart, Sparkles, Download } from 'lucide-react';
import { WeddingData } from '../types/wedding';
import { BotanicalDivider, WashiTape } from './botanical/BotanicalDecorations';

interface CountdownSectionProps {
  data: WeddingData;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ data }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  const weddingTargetDate = new Date(data.weddingDate || "2026-12-20T08:00:00").getTime();

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = weddingTargetDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isPast: true,
        });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({
          days,
          hours,
          minutes,
          seconds,
          isPast: false,
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [weddingTargetDate]);

  // Google Calendar URL Generator
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent(`The Wedding of ${data.groom.nickname} & ${data.bride.nickname}`);
    const details = encodeURIComponent(`Undangan Pernikahan ${data.groom.fullName} & ${data.bride.fullName}.\nVenue: ${data.akad.venueName}\nAlamat: ${data.akad.address}`);
    const location = encodeURIComponent(`${data.akad.venueName}, ${data.akad.address}`);
    // Start: 20261220T010000Z (08:00 WIB = 01:00 UTC)
    const dates = "20261220T010000Z/20261220T080000Z";
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  // iCal file download generator
  const downloadIcsFile = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Garden Romance Wedding//ID",
      "BEGIN:VEVENT",
      "SUMMARY:The Wedding of " + data.groom.nickname + " & " + data.bride.nickname,
      "DESCRIPTION:Pernikahan " + data.groom.fullName + " & " + data.bride.fullName,
      "LOCATION:" + data.akad.venueName + ", " + data.akad.address,
      "DTSTART:20261220T010000Z",
      "DTEND:20261220T080000Z",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", `Wedding_${data.groom.nickname}_${data.bride.nickname}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="countdown" className="relative py-16 sm:py-24 px-4 bg-[#F3ECE2]/60">
      <div className="max-w-xl mx-auto text-center relative z-10">
        {/* Washi Tape Accent */}
        <div className="flex justify-center -mb-3">
          <WashiTape variant="beige" angle={-1.5} className="w-32 h-6" />
        </div>

        {/* Vintage Tear-off Calendar Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl p-6 sm:p-8 paper-card border border-[#D6CABA] relative shadow-lg"
        >
          <span className="text-[11px] font-sans font-semibold tracking-[0.28em] text-[#7D9080] uppercase block mb-1">
            Save The Date
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
            Menghitung Hari Bahagia
          </h2>

          <BotanicalDivider className="w-36 h-6 mx-auto my-3 text-[#7D9080]" />

          {/* Calendar Sheet Widget */}
          <div className="my-6 mx-auto max-w-[240px] rounded-xl overflow-hidden border-2 border-[#D6CABA] shadow-md bg-[#FAF7F2]">
            {/* Red/Rose Calendar Top bar */}
            <div className="bg-[#C48B90] text-white py-2 px-4 flex items-center justify-between border-b border-[#B47379]">
              <span className="font-sans text-xs uppercase tracking-widest font-bold">DECEMBER</span>
              <span className="font-sans text-xs opacity-90">MINGGU</span>
            </div>
            
            {/* Big Date Number */}
            <div className="py-6 px-4 bg-white text-center">
              <span className="font-serif text-6xl sm:text-7xl font-bold text-[#2C2825] leading-none block">
                20
              </span>
              <span className="font-serif text-lg text-[#7D9080] tracking-widest uppercase block mt-1">
                2026
              </span>
            </div>

            {/* Calendar Bottom Bar */}
            <div className="bg-[#FAF7F2] py-1.5 px-3 border-t border-[#EAE1D2] text-[11px] font-medium text-[#6B625B]">
              The Wedding Celebration
            </div>
          </div>

          {/* Live Countdown Display */}
          {!timeLeft.isPast ? (
            <div className="space-y-4 my-6">
              {/* Days Count Hero */}
              <div className="inline-block px-6 py-2 rounded-full bg-[#EBF0E9] border border-[#A3B899]">
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#586B5B] tracking-wider">
                  {timeLeft.days} <span className="text-sm font-sans font-medium uppercase text-[#7D9080]">Hari Menuju Acara</span>
                </p>
              </div>

              {/* Hours, Minutes, Seconds Grid */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 max-w-sm mx-auto">
                <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#D6CABA] text-center">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2825] block">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#7D9080] font-medium">
                    Jam
                  </span>
                </div>
                <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#D6CABA] text-center">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2825] block">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#7D9080] font-medium">
                    Menit
                  </span>
                </div>
                <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#D6CABA] text-center">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#C48B90] block animate-pulse">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#7D9080] font-medium">
                    Detik
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="my-6 p-4 rounded-xl bg-[#EBF0E9] border border-[#A3B899] text-center">
              <CheckCircle2 className="w-8 h-8 text-[#586B5B] mx-auto mb-2" />
              <p className="font-serif text-xl font-bold text-[#2C2825]">
                Alhamdulillah, Acara Telah Terlaksana
              </p>
              <p className="text-xs text-[#6B625B] mt-1">
                Terima kasih atas kehadiran, doa, dan cinta dari seluruh keluarga &amp; sahabat.
              </p>
            </div>
          )}

          {/* Calendar Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={getGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#7D9080] hover:bg-[#586B5B] text-white font-sans text-xs uppercase tracking-wider font-semibold transition-all shadow-xs"
            >
              <Calendar className="w-4 h-4" />
              <span>Simpan ke Google Calendar</span>
            </a>

            <button
              onClick={downloadIcsFile}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EAE1D2] text-[#586B5B] border border-[#D6CABA] font-sans text-xs font-medium transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download iCal (.ics)</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
