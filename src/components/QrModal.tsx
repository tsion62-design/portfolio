import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { TSION_PROFILE } from '../data/portfolioData';

interface QrModalProps {
  open: boolean;
  onClose: () => void;
}

export default function QrModal({ open, onClose }: QrModalProps) {
  const [qrUrl, setQrUrl] = useState('');

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(TSION_PROFILE.instagramUrl, {
      margin: 2,
      width: 300,
      color: { dark: '#0e0a0b', light: '#eadbc8' },
    })
      .then((url) => {
        if (active) setQrUrl(url);
      })
      .catch(() => {
        if (active) setQrUrl('');
      });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      active = false;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e0a0b]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xs bg-[#160f11] text-[#eadbc8] border border-[#3a2429] p-6 text-center space-y-5"
      >
        <div className="flex items-center justify-between">
          <span id="qr-modal-title" className="font-mono text-xs uppercase tracking-wider text-[#b5a397]">
            Instagram QR
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR modal"
            className="w-8 h-8 inline-flex items-center justify-center border border-[#3a2429] hover:bg-[#eadbc8] hover:text-[#0e0a0b] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="w-48 h-48 mx-auto bg-[#eadbc8] p-2.5 border border-[#9e4250]">
          {qrUrl && (
            <img
              src={qrUrl}
              alt="Instagram QR code for @million.zion"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          )}
        </div>

        <div className="space-y-2">
          <p className="font-mono text-xs text-[#d48b94]">{TSION_PROFILE.instagramHandle}</p>
          <a
            href={TSION_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#eadbc8] text-[#0e0a0b] hover:bg-[#9e4250] hover:text-[#eadbc8] transition-colors"
          >
            Open Instagram
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
