'use client';

import Image from 'next/image';
import { useTranslations, useMessages } from 'next-intl';
import { useState, useCallback } from 'react';

const photos = [
  { src: '/gallery/old-venetian-port-of-chania (1).jpg', width: 4032, height: 3024, alt: 'Old Venetian Port of Chania Photo 1' },
  { src: '/gallery/old-venetian-port-of-chania (2).jpg', width: 4000, height: 3000, alt: 'Old Venetian Port of Chania Photo 2' },
  { src: '/gallery/old-venetian-port-of-chania (3).jpg', width: 1183, height: 887, alt: 'Old Venetian Port of Chania Photo 3' },
  { src: '/gallery/old-venetian-port-of-chania (4).jpg', width: 4608, height: 3456, alt: 'Old Venetian Port of Chania Photo 4' },
  { src: '/gallery/old-venetian-port-of-chania (5).jpg', width: 4000, height: 2250, alt: 'Old Venetian Port of Chania Photo 5' },
  { src: '/gallery/old-venetian-port-of-chania (6).jpg', width: 4032, height: 3024, alt: 'Old Venetian Port of Chania Photo 6' },
  { src: '/gallery/old-venetian-port-of-chania (7).jpg', width: 4032, height: 2268, alt: 'Old Venetian Port of Chania Photo 7' },
  { src: '/gallery/old-venetian-port-of-chania (8).jpg', width: 4900, height: 3264, alt: 'Old Venetian Port of Chania Photo 8' },
  { src: '/gallery/old-venetian-port-of-chania (9).jpg', width: 2048, height: 1536, alt: 'Old Venetian Port of Chania Photo 9' },
  { src: '/gallery/old-venetian-port-of-chania (10).jpg', width: 4032, height: 1908, alt: 'Old Venetian Port of Chania Photo 10' },
  { src: '/gallery/old-venetian-port-of-chania (11).jpg', width: 4608, height: 3456, alt: 'Old Venetian Port of Chania Photo 11' },
  { src: '/gallery/old-venetian-port-of-chania (12).jpg', width: 4032, height: 3024, alt: 'Old Venetian Port of Chania Photo 12' },
  { src: '/gallery/old-venetian-port-of-chania (13).jpg', width: 4000, height: 3000, alt: 'Old Venetian Port of Chania Photo 13' },
  { src: '/gallery/old-venetian-port-of-chania (14).jpg', width: 3000, height: 4000, alt: 'Old Venetian Port of Chania Photo 14' },
  { src: '/gallery/old-venetian-port-of-chania (15).jpg', width: 3000, height: 4000, alt: 'Old Venetian Port of Chania Photo 15' },
  { src: '/gallery/old-venetian-port-of-chania (16).jpg', width: 4160, height: 3120, alt: 'Old Venetian Port of Chania Photo 16' },
  { src: '/gallery/old-venetian-port-of-chania (17).jpg', width: 8160, height: 6144, alt: 'Old Venetian Port of Chania Photo 17' },
  { src: '/gallery/old-venetian-port-of-chania (18).jpg', width: 2000, height: 1500, alt: 'Old Venetian Port of Chania Photo 18' },
];

export default function Gallery() {
  const t = useTranslations('gallery');
  const messages = useMessages() as any;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const captions = (messages?.gallery?.captions || []) as string[];

  const galleryPhotos = photos.map((photo, i) => ({
    ...photo,
    alt: captions[i] || photo.alt,
  }));

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? galleryPhotos.length - 1 : prev - 1));
  }, [galleryPhotos.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === galleryPhotos.length - 1 ? 0 : prev + 1));
  }, [galleryPhotos.length]);

  const openLightbox = () => setIsLightboxOpen(true);
  const closeLightbox = () => setIsLightboxOpen(false);

  const mapsLink = messages?.hero?.mapsLink || 'https://maps.app.goo.gl/2ABtjDZz3dGynkJV8';

  return (
    <>
      <section id="gallery" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('title')}
          </h2>
          <p className="mb-8" style={{ color: 'var(--text-muted)' }}>{t('subtitle')}</p>
          <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

          <div className="relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {(showAll ? galleryPhotos : galleryPhotos.slice(0, 8)).map((photo, i) => (
                <div
                  key={i}
                  className={`gallery-item relative group cursor-pointer ${i === 0 && !showAll ? 'col-span-2 row-span-2' : ''}`}
                  onClick={() => {
                    setCurrentIndex(i);
                    openLightbox();
                  }}
                >
                  <Image
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    unoptimized
                    alt={photo.alt}
                    className="w-full h-full object-cover rounded-lg"
                    style={{ minHeight: i === 0 ? '400px' : '180px' }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors rounded-lg flex items-end">
                    <p className="text-white text-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      {photo.alt}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {showAll && (
              <>
                <button
                  onClick={goToPrevious}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-colors"
                  aria-label="Previous photo"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-colors"
                  aria-label="Next photo"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </>
            )}

            <div className="flex justify-center mt-6 gap-4 items-center">
              {!showAll && galleryPhotos.length > 8 && (
                <button
                  onClick={() => setShowAll(true)}
                  className="text-sm hover:underline font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  {t('showAll') || `View All ${galleryPhotos.length} Photos`}
                </button>
              )}
              {showAll && (
                <button
                  onClick={() => setShowAll(false)}
                  className="text-sm hover:underline font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  {t('showLess') || 'Show Less'}
                </button>
              )}
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                {t('viewAll')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label="Close lightbox"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label="Previous photo"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <Image
            src={galleryPhotos[currentIndex].src}
            width={galleryPhotos[currentIndex].width}
            height={galleryPhotos[currentIndex].height}
            unoptimized
            loading="eager"
            alt={galleryPhotos[currentIndex].alt}
            className="w-auto h-auto max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label="Next photo"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {currentIndex + 1} / {galleryPhotos.length}
          </div>
        </div>
      )}
    </>
  );
}
