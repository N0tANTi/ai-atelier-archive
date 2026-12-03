import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Coffee, Globe, Sparkles, X } from 'lucide-react';
import { siteConfig } from '../site.config';
import { projects, allDemos, allRepos } from '../lib/content';

export function DouyinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
    </svg>
  );
}

export function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function SponsorModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { sponsor } = siteConfig.creator;
  const hasWechat = Boolean(sponsor.wechatQr);
  const hasAlipay = Boolean(sponsor.alipayQr);
  const [channel, setChannel] = useState<'wechat' | 'alipay'>(
    hasWechat ? 'wechat' : 'alipay'
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !sponsor.enabled) return null;

  const activeQr = channel === 'wechat' ? sponsor.wechatQr : sponsor.alipayQr;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="my-auto w-full max-w-md border border-[var(--ink-base)] bg-white text-[var(--ink-base)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--blueprint-line)] bg-[var(--bg-dark-band)] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <Coffee className="h-4 w-4 text-[#FAD24B]" />
            <span className="font-display text-sm font-bold">{sponsor.headline}</span>
          </div>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center bg-white/10 text-white hover:bg-[var(--brand-blue)]"
            aria-label="关闭赞赏窗口"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
            {sponsor.subtitle}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {sponsor.note}
          </p>

          {hasWechat && hasAlipay && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={() => setChannel('wechat')}
                className={`py-2 font-mono-tech text-xs font-bold transition-colors ${
                  channel === 'wechat'
                    ? 'bg-[#07C160] text-white'
                    : 'border border-[var(--hairline-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                微信赞赏码
              </button>
              <button
                onClick={() => setChannel('alipay')}
                className={`py-2 font-mono-tech text-xs font-bold transition-colors ${
                  channel === 'alipay'
                    ? 'bg-[#1677FF] text-white'
                    : 'border border-[var(--hairline-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                支付宝收款码
              </button>
            </div>
          )}

          {activeQr && (
            <div className="mt-5 flex justify-center border border-[var(--blueprint-line-strong)] bg-[var(--bg-subtle)] p-3">
              <img
                src={activeQr}
                alt={channel === 'wechat' ? '阿提笔记 · 微信赞赏码' : '阿提笔记 · 支付宝收款码'}
                className="max-h-[360px] w-auto object-contain shadow-sm"
              />
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export function CreatorProfileSection() {
  const { creator } = siteConfig;
  const [sponsorOpen, setSponsorOpen] = useState(false);

  return (
    <section className="border-t border-[var(--blueprint-line)] bg-[var(--bg-subtle)]">
      <div className="mx-auto max-w-[1400px] border-x border-[var(--blueprint-line)] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-8 border border-[var(--ink-base)] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Creator Identity & Bio */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--brand-blue)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>CREATOR PROFILE · 关于作者</span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center bg-[var(--brand-blue)] font-display text-2xl font-bold text-white">
                  <span>{creator.monogram}</span>
                  <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 border-2 border-white bg-[#B4DC19]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="font-display text-2xl font-bold text-[var(--ink-base)] sm:text-3xl">
                      {creator.nameZh}
                    </h2>
                    <span className="font-mono-tech text-sm font-semibold text-[var(--brand-blue)]">
                      {creator.nameEn}
                    </span>
                  </div>
                  <p className="mt-1 font-mono-tech text-xs text-[var(--ink-secondary)]">
                    {creator.role}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                {creator.bio}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {creator.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[var(--blueprint-line-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-base)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[var(--blueprint-line)] pt-5">
              <div>
                <p className="font-display text-2xl font-bold text-[var(--ink-base)]">
                  {String(projects.length).padStart(2, '0')}
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  归档项目
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[var(--brand-blue)]">
                  {String(allDemos.length).padStart(2, '0')}
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  在线可玩 / 动画
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[var(--ink-base)]">
                  {String(allRepos.length).padStart(2, '0')}
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  开源仓库
                </p>
              </div>
            </div>
          </div>

          {/* Right: Dropbox Color-Block Social & Direct Links */}
          <div className="flex flex-col justify-between gap-3 border-t border-[var(--blueprint-line)] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              CONNECT &amp; FOLLOW · 关注与直达
            </div>

            <div className="flex flex-1 flex-col justify-center gap-3">
              {/* Douyin Tile */}
              <a
                href={creator.douyinUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 bg-[#1E1919] p-4 text-white transition-colors duration-200 hover:bg-[#0061FF]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/12 text-[#3DD6F5] transition-colors group-hover:bg-white/20 group-hover:text-white">
                    <DouyinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-base font-bold">
                        抖音主页
                      </span>
                      <span className="bg-white/15 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold">
                        DOUYIN
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono-tech text-xs text-white/75">
                      {creator.douyinHandle} · 作品演示与幕后拆解
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {/* GitHub Tile */}
              <a
                href={creator.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 bg-[#2B4464] p-4 text-white transition-colors duration-200 hover:bg-[#1E1919]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/12 text-[#82B8FF] transition-colors group-hover:bg-white/20 group-hover:text-white">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-base font-bold">
                        GitHub 主页
                      </span>
                      <span className="bg-white/15 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold">
                        OPEN SOURCE
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono-tech text-xs text-white/75">
                      github.com/N0tANTi · 全部开源项目源码
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {/* Main Site Tile */}
              <a
                href={creator.mainSiteUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 border border-[var(--ink-base)] bg-[var(--bg-subtle)] p-4 text-[var(--ink-base)] transition-colors duration-200 hover:bg-[#1E1919] hover:text-white"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--ink-base)] text-white transition-colors group-hover:bg-[var(--brand-blue)]">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-base font-bold">
                        个人主站
                      </span>
                      <span className="border border-current/25 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold opacity-80">
                        PORTFOLIO
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono-tech text-xs opacity-70">
                      {creator.mainSiteLabel} · 阅读、音乐与影像志
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {/* Optional Sponsor Trigger (auto-enabled once QR images are configured) */}
              {creator.sponsor.enabled && (
                <button
                  onClick={() => setSponsorOpen(true)}
                  className="group flex items-center justify-between gap-4 bg-[#FAD24B] p-4 text-left text-[#1E1919] transition-colors duration-200 hover:bg-[#1E1919] hover:text-[#FAD24B]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#1E1919] text-[#FAD24B] group-hover:bg-[#FAD24B] group-hover:text-[#1E1919]">
                      <Coffee className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="font-display text-base font-bold">
                        {creator.sponsor.headline}
                      </span>
                      <p className="mt-0.5 font-mono-tech text-xs opacity-80">
                        支持开源 3D 实验 · 微信 / 支付宝赞赏
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <SponsorModal open={sponsorOpen} onClose={() => setSponsorOpen(false)} />
    </section>
  );
}

export function CreatorMiniStrip() {
  const { creator } = siteConfig;
  const [sponsorOpen, setSponsorOpen] = useState(false);

  return (
    <div className="mt-12 border border-[var(--blueprint-line-strong)] bg-[var(--bg-subtle)] p-5">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--brand-blue)] font-display text-sm font-bold text-white">
            {creator.monogram}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-sm font-bold text-[var(--ink-base)]">
                作者：{creator.nameZh}（{creator.nameEn}）
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                {creator.role}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              更多实时 3D 视觉实验与制作拆解，欢迎关注抖音 {creator.douyinHandle} 或 Star GitHub 仓库。
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={creator.douyinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#1E1919] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-white transition-colors hover:bg-[var(--brand-blue)]"
          >
            <DouyinIcon className="h-3.5 w-3.5 text-[#3DD6F5]" />
            <span>{creator.douyinHandle}</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={creator.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-[var(--ink-base)] bg-white px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[var(--ink-base)] transition-colors hover:bg-[var(--ink-base)] hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>{creator.githubHandle}</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          {creator.sponsor.enabled && (
            <button
              onClick={() => setSponsorOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#FAD24B] px-3 py-1.5 font-mono-tech text-[11px] font-bold text-[#1E1919] transition-colors hover:bg-[#1E1919] hover:text-[#FAD24B]"
            >
              <Coffee className="h-3.5 w-3.5" />
              <span>赞赏支持</span>
            </button>
          )}
        </div>
      </div>

      <SponsorModal open={sponsorOpen} onClose={() => setSponsorOpen(false)} />
    </div>
  );
}
