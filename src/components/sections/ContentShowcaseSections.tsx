import React, { useMemo, useState } from 'react';
import { Monitor, MessageCircle, Search, Send, Tv } from 'lucide-react';
import {
  CATEGORY_STRIP,
  CHANNEL_CATEGORIES,
  CHANNEL_ENTRIES,
  ChannelCategory,
  LIVE_SPORTS,
  MOVIE_GENRES,
  PLATFORM_FEATURES,
  SERIES_GENRES,
  SETUP_GUIDES,
  SUPPORTED_DEVICES,
  WHATSAPP_URL,
  buildTelegramLink,
} from '../../data/siteData';
import { useTranslation } from '../../context/TranslationContext';
import { RevealSection } from '../RevealSection';

export const ContentShowcaseSections: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ChannelCategory>('All');
  const { t } = useTranslation();

  const filteredChannels = useMemo(() => {
    return CHANNEL_ENTRIES.filter((ch) => {
      const matchesCat = selectedCategory === 'All' || ch.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        ch.name.toLowerCase().includes(q) ||
        ch.category.toLowerCase().includes(q) ||
        ch.tag.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [search, selectedCategory]);

  return (
    <>
      {/* 3. Channel Browser (#channels) — ALL 20 original channel images */}
      <RevealSection id="channels">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '28px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '16px',
                marginBottom: '22px',
              }}
            >
              <div className="section-header-block" style={{ marginBottom: 0 }}>
                <span className="eyebrow-label">✦ {t('CHANNEL BROWSER')}</span>
                <h2>{t('Check Channels')}</h2>
                <p>{t('Browse available channel categories before ordering.')}</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <a
                  href={buildTelegramLink('Hi, I want to check channel availability.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-pill"
                >
                  <Send size={15} />
                  <span>{t('Check Channel Availability')}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <MessageCircle size={15} className="text-brand" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Search & Filter Controls */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  flex: '1 1 240px',
                  maxWidth: '340px',
                }}
              >
                <Search
                  size={15}
                  style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('Search channels...')}
                  aria-label="Search channels"
                  style={{
                    width: '100%',
                    background: 'rgba(226, 232, 240, 0.05)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '10px',
                    padding: '10px 14px 10px 38px',
                    color: '#FFFFFF',
                    fontSize: '13.5px',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {CHANNEL_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '999px',
                        border: active
                          ? '1px solid var(--accent-bright)'
                          : '1px solid rgba(148, 163, 184, 0.16)',
                        background: active
                          ? 'linear-gradient(135deg, var(--accent-deep) 0%, var(--accent) 100%)'
                          : 'rgba(226, 232, 240, 0.05)',
                        color: '#FFFFFF',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {t(category)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Channel Cards with Original Channel Images */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))',
                gap: '14px',
              }}
            >
              {filteredChannels.map((channel) => (
                <div
                  key={channel.name}
                  className="server-card"
                  style={{
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div className="media-image-frame" style={{ height: '112px' }}>
                    <img src={channel.image} alt={channel.name} loading="lazy" />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                      color: 'var(--accent-bright)',
                      fontWeight: 600,
                    }}
                  >
                    <span>{t(channel.category)}</span>
                    <span>{t(channel.tag)}</span>
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                    }}
                  >
                    <Tv size={14} className="text-brand" />
                    <span>{t(channel.name)}</span>
                  </div>
                </div>
              ))}
            </div>

            {filteredChannels.length === 0 && (
              <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                {t('No channel categories matched your search. Try another filter or ask @Phamouxetv on Telegram.')}
              </div>
            )}

            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '18px' }}>
              {t(
                'Listed entries show example categories. Channel line-ups can change and vary by region — always confirm the channels you need on Telegram before ordering.'
              )}
            </p>
          </div>
        </div>
      </RevealSection>

      {/* 4. Live Sports (#sports) — All 5 Original Sports Images */}
      <RevealSection id="sports">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '28px' }}>
            <div className="section-header-block">
              <span className="eyebrow-label">✦ {t('LIVE SPORTS')}</span>
              <h2>{t('Major Sports Coverage')}</h2>
              <p>{t('Availability depends on the current service and region.')}</p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
                gap: '16px',
              }}
            >
              {LIVE_SPORTS.map((sport) => (
                <div
                  key={sport.num}
                  className="server-card"
                  style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                >
                  <div className="media-image-frame" style={{ height: '130px' }}>
                    <img src={sport.image} alt={sport.name} loading="lazy" />
                    <div
                      style={{
                        position: 'absolute',
                        top: '8px',
                        left: '8px',
                        padding: '3px 8px',
                        borderRadius: '999px',
                        background: 'rgba(6, 9, 19, 0.8)',
                        border: '1px solid rgba(56, 189, 248, 0.45)',
                        fontSize: '11px',
                        fontWeight: 800,
                        color: 'var(--accent-bright)',
                      }}
                    >
                      {sport.num}
                    </div>
                  </div>
                  <div style={{ fontSize: '17px', fontWeight: 700 }}>{t(sport.name)}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                    {t(sport.note)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 5 & 6. Movies & On-Demand + TV Series + Category Strip with ALL original visuals */}
      <RevealSection id="movies">
        <div className="container-shell">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
              gap: '20px',
            }}
          >
            {/* Movies & On-Demand */}
            <div className="bento-card" style={{ padding: '26px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '8px',
                }}
              >
                <span className="eyebrow-label">{t('MOVIES & ON-DEMAND')}</span>
                <span style={{ color: 'var(--gold)' }}>✦</span>
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '10px' }}>
                {t('Cinema & VOD Library')}
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                {t('Organized movie genres ready across supported players and devices.')}
              </p>

              <div className="media-image-frame" style={{ height: '190px', marginBottom: '18px' }}>
                <img
                  src="/images/famous/movies.jpg"
                  alt="4K Home Cinema and On-Demand Movies"
                />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                  gap: '10px',
                }}
              >
                {MOVIE_GENRES.map((genre) => (
                  <div
                    key={genre.name}
                    className="server-card"
                    style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}
                  >
                    <div className="media-image-frame" style={{ height: '82px' }}>
                      <img src={genre.image} alt={genre.name} loading="lazy" />
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 700, textAlign: 'center' }}>
                      {t(genre.name)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TV Series & Categories Strip */}
            <div
              id="series"
              className="bento-card"
              style={{
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '18px',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px',
                  }}
                >
                  <span className="eyebrow-label">{t('TV SERIES')}</span>
                  <span style={{ color: 'var(--gold)' }}>✦</span>
                </div>
                <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '10px' }}>
                  {t('Series & Boxsets')}
                </h2>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  {t('Browse organized episodic collections across popular genres.')}
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '10px',
                  }}
                >
                  {SERIES_GENRES.map((genre) => (
                    <div
                      key={genre.name}
                      className="server-card"
                      style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}
                    >
                      <div className="media-image-frame" style={{ height: '94px' }}>
                        <img src={genre.image} alt={genre.name} loading="lazy" />
                      </div>
                      <div style={{ fontSize: '13px', fontWeight: 700, textAlign: 'center' }}>
                        {t(genre.name)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                id="categories"
                style={{ borderTop: '1px solid rgba(148, 163, 184, 0.14)', paddingTop: '16px' }}
              >
                <div className="eyebrow-label" style={{ marginBottom: '12px' }}>
                  {t('CONTENT CATEGORIES')}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '10px',
                  }}
                >
                  {CATEGORY_STRIP.map((cat) => (
                    <div
                      key={cat.name}
                      className="server-card"
                      style={{ padding: '7px', display: 'flex', flexDirection: 'column', gap: '6px' }}
                    >
                      <div className="media-image-frame" style={{ height: '66px' }}>
                        <img src={cat.image} alt={cat.name} loading="lazy" />
                      </div>
                      <div style={{ fontSize: '12px', fontWeight: 600, textAlign: 'center' }}>
                        {t(cat.name)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 8. Features (#features) — Staggered Tag Reveal */}
      <RevealSection id="features">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '28px' }}>
            <div className="section-header-block" style={{ marginBottom: '20px' }}>
              <span className="eyebrow-label">✦ {t('PLATFORM CAPABILITIES')}</span>
              <h2>{t('Built for a better streaming experience')}</h2>
              <p>{t('Designed around reliability, clean organization, and direct support.')}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {PLATFORM_FEATURES.map((feat, idx) => (
                <span
                  key={feat}
                  className="skill-tag-pill stagger-item"
                  style={{ animationDelay: `${idx * 55}ms` }}
                >
                  <span style={{ color: 'var(--accent-bright)' }}>✦</span>
                  <span>{t(feat)}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 9. Device Compatibility (#devices) with Original Devices Photo */}
      <RevealSection id="devices">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '28px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
                gap: '22px',
                alignItems: 'center',
                marginBottom: '22px',
              }}
            >
              <div>
                <div className="section-header-block" style={{ marginBottom: '16px' }}>
                  <span className="eyebrow-label">✦ {t('COMPATIBILITY')}</span>
                  <h2>{t('Watch on your devices')}</h2>
                  <p>
                    {t('Supported across major Smart TVs, streaming sticks, mobile devices, and desktops.')}
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <a
                    href={buildTelegramLink('Hi, can I check my device compatibility?')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brand-pill"
                  >
                    <Send size={15} />
                    <span>{t('Ask about my device')}</span>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass"
                  >
                    <MessageCircle size={15} className="text-brand" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
              <div className="media-image-frame" style={{ height: '190px' }}>
                <img src="/images/famous/devices.jpg" alt="Supported Devices Compatibility" />
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(185px, 100%), 1fr))',
                gap: '12px',
              }}
            >
              {SUPPORTED_DEVICES.map((device) => (
                <div
                  key={device}
                  className="server-card"
                  style={{
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '13.5px',
                    fontWeight: 600,
                  }}
                >
                  <Monitor size={16} className="text-brand" />
                  <span>{t(device)}</span>
                </div>
              ))}
            </div>

            {/* Step-by-Step Setup Guides Hub (from Vertex) */}
            <div
              style={{
                borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                marginTop: '26px',
                paddingTop: '24px',
              }}
            >
              <div className="section-header-block" style={{ marginBottom: '18px' }}>
                <span className="eyebrow-label">✦ {t('STEP-BY-STEP SETUP HUB')}</span>
                <h3 style={{ fontSize: '22px', fontWeight: 700, marginTop: '6px' }}>
                  {t('How to Install & Setup')}
                </h3>
                <p>{t('Select your streaming device below for a quick 3-step installation guide.')}</p>
              </div>

              <div className="grid-auto-280">
                {SETUP_GUIDES.map((guide) => (
                  <div
                    key={guide.platform}
                    className="server-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '8px',
                        }}
                      >
                        <span style={{ fontWeight: 700, fontSize: '15.5px' }}>
                          {t(guide.platform)}
                        </span>
                        <span
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 700,
                            padding: '3px 8px',
                            borderRadius: '999px',
                            background: 'rgba(14, 165, 233, 0.16)',
                            border: '1px solid rgba(56, 189, 248, 0.35)',
                            color: 'var(--accent-tint)',
                          }}
                        >
                          {t(guide.badge)}
                        </span>
                      </div>
                      <ol
                        style={{
                          listStyle: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '7px',
                          fontSize: '12.5px',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {guide.steps.map((stepText, idx) => (
                          <li key={idx} style={{ display: 'flex', gap: '8px' }}>
                            <span style={{ color: 'var(--accent-bright)', fontWeight: 700 }}>
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{t(stepText)}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <a
                      href={buildTelegramLink(guide.telegramMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 600,
                        color: 'var(--accent-bright)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span>{t(guide.ctaText)} →</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
};
