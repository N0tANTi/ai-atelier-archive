import { useState } from 'react';
import { ArrowUpRight, Coffee, Globe } from 'lucide-react';
import { siteConfig } from '../site.config';
import { DouyinIcon, GitHubIcon, SponsorModal } from './CreatorProfileSection';

export function Footer() {
  const { creator } = siteConfig;
  const [sponsorOpen, setSponsorOpen] = useState(false);

  return (
    <footer className="bg-[var(--bg-dark-band)] text-white">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 border-x border-white/10 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center bg-[var(--brand-blue)] font-display text-xs font-bold text-white">
              Ai
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-white">
              {siteConfig.brandEn}
            </span>
            <span className="text-xs text-white/35">·</span>
            <span className="text-xs text-white/75">
              {creator.nameZh} ({creator.nameEn})
            </span>
          </div>
          <p className="mt-2 font-mono-tech text-[10px] tracking-[0.1em] text-white/45">
            CREATIVE CODING ARCHIVE · THREE.JS / WEBGL2 / BLENDER · MARKDOWN-DRIVEN
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] text-white/70">
          {creator.sponsor.enabled && (
            <button
              onClick={() => setSponsorOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#FAD24B] px-3 py-1.5 font-bold text-[#1E1919] transition-colors hover:bg-white"
            >
              <Coffee className="h-3.5 w-3.5" />
              <span>请喝杯咖啡</span>
            </button>
          )}

          <a
            href={creator.douyinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-white transition-colors hover:border-[#3DD6F5] hover:text-[#3DD6F5]"
          >
            <DouyinIcon className="h-3.5 w-3.5 text-[#3DD6F5]" />
            <span>抖音 {creator.douyinHandle}</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <a
            href={creator.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-white transition-colors hover:border-[#3DD6F5] hover:text-[#3DD6F5]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GITHUB {creator.githubHandle}</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <a
            href={creator.mainSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-white/75 transition-colors hover:text-[#FAD24B]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{creator.mainSiteLabel}</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      <SponsorModal open={sponsorOpen} onClose={() => setSponsorOpen(false)} />
    </footer>
  );
}
