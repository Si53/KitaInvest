/**
 * Komponen Pemutar Video YouTube Edukasi - KitaInvest
 * Agent 4: Multimedia & Visual Asset
 * Domain: /src/components/media/
 *
 * Mematuhi RULES.md & Proposal Bagian C.5:
 * 1. Video YouTube berbahasa Indonesia sesuai topik
 * 2. Rasio 16:9 responsif, border-radius 16px, bingkai gelap #0B0F19
 * 3. DILARANG autoplay (video baru berjalan saat pengguna menekan tombol putar)
 * 4. Panel Collapsible "Ringkasan & Transkrip Inti Video" untuk mode tanpa suara (muted) / hemat kuota
 */

import React, { useState } from 'react';

export function VideoPlayerCard({
  videoId,
  videoTitle,
  channel,
  summary,
  transcriptPoints = [],
}) {
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);

  return (
    <div className="video-player-card-dark">
      {/* Header Video */}
      <div className="video-card-header">
        <div className="video-badge-group">
          <span className="video-status-badge">Video pendamping</span>
          {channel && <span className="video-channel">{channel}</span>}
        </div>
        <h3 id="section-video" className="video-card-title">{videoTitle}</h3>
        <p className="video-card-subtitle">
          Jika video tidak muncul, <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer" style={{color:'inherit'}}>buka di YouTube</a> atau baca ringkasan di bawah.
        </p>
      </div>

      {/* Frame Video Responsif 16:9 */}
      <div className="video-responsive-frame">
        <iframe
          className="video-iframe"
          src={`https://www.youtube.com/embed/${videoId}?rel=0`}
          title={videoTitle}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>

      {/* Bagian Collapsible Ringkasan & Transkrip */}
      <div className="video-transcript-wrapper">
        <button
          type="button"
          className={`transcript-toggle-button ${isTranscriptOpen ? 'active' : ''}`}
          onClick={() => setIsTranscriptOpen(!isTranscriptOpen)}
          aria-expanded={isTranscriptOpen}
        >
          <span className="toggle-left-content">
            <strong>Ringkasan materi</strong>
            <span className="transcript-hint-badge">(Mode Hemat Kuota / Tanpa Suara)</span>
          </span>
          <span className="toggle-arrow-icon" aria-hidden="true">
            {isTranscriptOpen ? 'Sembunyikan' : 'Buka'}
          </span>
        </button>

        {isTranscriptOpen && (
          <div className="transcript-content-panel">
            {summary && (
              <div className="transcript-summary-box">
                <strong className="summary-heading">Pokok materi</strong>
                <p className="summary-text">{summary}</p>
              </div>
            )}

            {transcriptPoints && transcriptPoints.length > 0 && (
              <div className="transcript-points-box">
                <strong className="points-heading">Poin penting</strong>
                <ul className="transcript-bullets-list">
                  {transcriptPoints.map((point, idx) => (
                    <li key={idx} className="transcript-bullet-item">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="transcript-footer-note">
              <em>Ringkasan ini merangkum konsep utama dengan bahasa sendiri.</em>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default VideoPlayerCard;
