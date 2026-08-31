import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, CreditCard, Copy, Check, QrCode, Package, Heart, Sparkles } from 'lucide-react';
import { WeddingData, BankAccount } from '../types/wedding';
import { BotanicalDivider, WashiTape, BotanicalCorner } from './botanical/BotanicalDecorations';

interface WeddingGiftSectionProps {
  data: WeddingData;
}

export const WeddingGiftSection: React.FC<WeddingGiftSectionProps> = ({ data }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [showQrisModal, setShowQrisModal] = useState(false);

  if (!data.options.showGift) return null;

  const handleCopyAccount = (bank: BankAccount) => {
    navigator.clipboard.writeText(bank.accountNumber);
    setCopiedId(bank.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleCopyAddress = () => {
    const full = `${data.physicalGiftAddress.recipient}\n${data.physicalGiftAddress.address}\nTelp: ${data.physicalGiftAddress.phone}`;
    navigator.clipboard.writeText(full);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  return (
    <section id="gift" className="relative py-16 sm:py-24 px-4 bg-[#FAF7F2]">
      <BotanicalCorner position="top-right" className="absolute top-0 right-0 w-36 h-36 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-left" className="absolute bottom-0 left-0 w-36 h-36 text-[#7D9080]/30" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-1">
            Wedding Gift
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
            Tanda Kasih &amp; Hadiah Pernikahan
          </h2>
          <p className="font-pinyon text-2xl sm:text-3xl text-[#C48B90] mt-1">
            With love and appreciation
          </p>
          <BotanicalDivider className="w-44 h-6 mx-auto mt-3 text-[#7D9080]" />
          <p className="font-sans text-xs sm:text-sm text-[#6B625B] leading-relaxed max-w-md mx-auto mt-3">
            Doa restu Anda merupakan karunia terindah bagi kami. Namun jika Anda bermaksud memberikan tanda kasih, Anda dapat menyalurkannya melalui:
          </p>
        </div>

        {/* Bank Account Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          {data.bankAccounts.map((bank, index) => {
            const isCopied = copiedId === bank.id;
            return (
              <motion.div
                key={bank.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-5 border border-[#D6CABA] paper-card relative shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-[#FAF7F2] border border-[#EAE1D2] text-[#586B5B]">
                      <CreditCard className="w-4 h-4 text-[#7D9080]" />
                    </div>
                    <h4 className="font-serif text-base font-semibold text-[#2C2825]">
                      {bank.bankName}
                    </h4>
                  </div>
                </div>

                {/* Account Number Box */}
                <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE1D2] flex items-center justify-between mb-2">
                  <div>
                    <span className="text-[10px] text-[#7D9080] uppercase tracking-wider block">
                      Nomor Rekening
                    </span>
                    <span className="font-mono text-base font-bold text-[#2C2825] tracking-wider">
                      {bank.accountNumber}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopyAccount(bank)}
                    className="p-2 rounded-lg bg-white hover:bg-[#EAE1D2] text-[#586B5B] border border-[#D6CABA] transition-colors cursor-pointer"
                    title="Salin Nomor Rekening"
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-[#586B5B]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#7D9080]" />
                    )}
                  </button>
                </div>

                <p className="text-xs text-[#6B625B]">
                  a.n. <span className="font-medium text-[#2C2825]">{bank.accountHolder}</span>
                </p>
                {isCopied && (
                  <p className="text-[10px] text-[#586B5B] font-medium mt-1 animate-fade-in">
                    ✓ Rekening tersalin ke clipboard
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Physical Gift Card */}
        {data.physicalGiftAddress && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-2xl p-6 border border-[#D6CABA] paper-card text-center relative max-w-xl mx-auto shadow-sm"
          >
            <div className="w-10 h-10 rounded-full bg-[#EBF0E9] text-[#586B5B] flex items-center justify-center mx-auto mb-3 border border-[#A3B899]">
              <Package className="w-5 h-5 text-[#7D9080]" />
            </div>

            <h4 className="font-serif text-lg font-semibold text-[#2C2825] mb-1">
              Kirim Kado Fisik
            </h4>
            <p className="text-xs text-[#6B625B] mb-2">
              Penerima: <span className="font-semibold text-[#2C2825]">{data.physicalGiftAddress.recipient}</span>
            </p>
            <p className="text-xs text-[#6B625B] leading-relaxed max-w-md mx-auto mb-4 bg-[#FAF7F2] p-3 rounded-xl border border-[#EAE1D2]">
              {data.physicalGiftAddress.address}
              <br />
              <span className="font-medium text-[#7D9080]">Telp / WhatsApp: {data.physicalGiftAddress.phone}</span>
            </p>

            <button
              onClick={handleCopyAddress}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EAE1D2] text-[#586B5B] border border-[#D6CABA] font-sans text-xs font-semibold transition-all cursor-pointer"
            >
              {copiedAddress ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#586B5B]" />
                  <span>Alamat Pengiriman Disalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#7D9080]" />
                  <span>Salin Alamat Pengiriman Kado</span>
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
