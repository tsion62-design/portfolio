import { useState } from 'react';
import {
  Check,
  Copy,
  Dribbble,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  QrCode,
} from 'lucide-react';
import { SOCIAL_CHANNELS, TSION_PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenMessage: () => void;
  onOpenQr: () => void;
}

export default function ContactSection({ onOpenMessage, onOpenQr }: ContactSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyIg = async () => {
    try {
      await navigator.clipboard.writeText(TSION_PROFILE.instagramHandle);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="contact" className="bg-[#0e0a0b] text-[#eadbc8]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-12 lg:pt-16 pb-8">
        <div className="border border-[#2b1a1f] bg-[#130d0f] grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#2b1a1f]">
          {/* Col 1: Editorial Callout */}
          <div className="md:col-span-3 p-6 flex flex-col justify-center">
            <h2 className="font-mono text-sm sm:text-base uppercase tracking-wider leading-snug text-[#eadbc8]">
              Let&apos;s create
              <br />
              something
            </h2>
            <p className="font-display italic text-4xl sm:text-5xl text-[#b65a67] leading-none mt-1">
              Amazing
            </p>
          </div>

          {/* Col 2: Availability & Message Button */}
          <div className="md:col-span-3 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#eadbc8] leading-relaxed">
                I&apos;m currently open
                <br />
                for new projects
              </p>
              <p className="text-xs text-[#b5a397]">
                Let&apos;s build something impactful and beautiful together.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenMessage}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#5e3840] bg-[#180f12] text-[11px] font-mono uppercase tracking-widest text-[#eadbc8] hover:border-[#eadbc8] hover:bg-[#eadbc8] hover:text-[#0e0a0b] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Send Me a Message</span>
                <span aria-hidden="true">✦</span>
              </button>
            </div>
          </div>

          {/* Col 3: Direct Contact & Social Links (@million.zion) */}
          <div id="socials" className="md:col-span-4 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <a
                href={TSION_PROFILE.emailHref}
                className="flex items-center gap-3 text-xs font-mono text-[#eadbc8] hover:text-[#d48b94] transition-colors"
              >
                <span className="w-7 h-7 inline-flex items-center justify-center border border-[#322024] shrink-0">
                  <Mail className="w-3.5 h-3.5 text-[#d48b94]" />
                </span>
                <span className="truncate">{TSION_PROFILE.email}</span>
              </a>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={TSION_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs font-mono text-[#eadbc8] hover:text-[#d48b94] transition-colors min-w-0"
                >
                  <span className="w-7 h-7 inline-flex items-center justify-center border border-[#322024] shrink-0">
                    <Instagram className="w-3.5 h-3.5 text-[#d48b94]" />
                  </span>
                  <span className="truncate">{TSION_PROFILE.instagramHandle}</span>
                </a>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyIg}
                    aria-label="Copy Instagram handle"
                    className="w-7 h-7 inline-flex items-center justify-center border border-[#322024] text-[#b5a397] hover:text-[#eadbc8] hover:border-[#5e3840] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={onOpenQr}
                    aria-label="Show Instagram QR code"
                    className="w-7 h-7 inline-flex items-center justify-center border border-[#322024] text-[#b5a397] hover:text-[#eadbc8] hover:border-[#5e3840] transition-colors cursor-pointer"
                  >
                    <QrCode className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Compact Social Icon Strip */}
            <div className="pt-3 border-t border-[#26161a] flex items-center gap-3">
              <a
                href={SOCIAL_CHANNELS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @million.zion"
                className="text-[#b5a397] hover:text-[#eadbc8] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_CHANNELS[1].url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
                className="text-[#b5a397] hover:text-[#eadbc8] transition-colors"
              >
                <Layers className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_CHANNELS[2].url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dribbble"
                className="text-[#b5a397] hover:text-[#eadbc8] transition-colors"
              >
                <Dribbble className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_CHANNELS[3].url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[#b5a397] hover:text-[#eadbc8] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 4: Portrait Thumbnail */}
          <div className="md:col-span-2 p-2.5 bg-[#160f11] flex items-stretch min-h-[160px]">
            <div className="relative w-full overflow-hidden border border-[#2b1a1f]">
              {!imgError ? (
                <img
                  src={TSION_PROFILE.portraitSrc}
                  alt="Tsion Millon portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#231116] font-display text-2xl italic text-[#eadbc8]">
                  TM
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
