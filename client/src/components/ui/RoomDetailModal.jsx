import { useState } from "react";

export const RoomDetailModal = ({ room, onClose, onBook }) => {
  const images = room?.gallery?.length ? room.gallery : room?.image ? [room.image] : [];
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!room) return null;

  const safeIdx = Math.min(activeImageIdx, Math.max(0, images.length - 1));
  const currentImage = images[safeIdx];

  const handlePrev = () => {
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveImageIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${room.title} details`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] text-[#171717] shadow-2xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close room details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#080d16]/80 text-base text-white backdrop-blur-sm transition-colors hover:bg-[#b88635]"
        >
          ✕
        </button>

        {/* Image Gallery Showcase */}
        <div className="bg-[#080d16] p-3 sm:p-4">
          <div className="relative h-64 w-full overflow-hidden rounded-2xl sm:h-80 md:h-[400px]">
            <img
              src={currentImage}
              alt={`${room.title} photo ${safeIdx + 1}`}
              className="h-full w-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080d16]/70 via-transparent to-transparent" />

            {/* Top Left Badges */}
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#d6a64c]/40 bg-[#080d16]/80 px-3.5 py-1 text-xs font-semibold text-[#f3d28e] backdrop-blur-sm">
                {room.destination} • {room.category}
              </span>
              <span className="rounded-full bg-[#b88635] px-3.5 py-1 text-xs font-semibold text-white">
                {room.tag}
              </span>
            </div>

            {/* Prev / Next Gallery Arrows */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#080d16]/70 text-xl text-white backdrop-blur-sm transition-colors hover:bg-[#b88635]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#080d16]/70 text-xl text-white backdrop-blur-sm transition-colors hover:bg-[#b88635]"
                >
                  ›
                </button>
              </>
            )}

            {/* Bottom Caption + Counter */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e5b45b]">
                  Room #{room.roomNumber} • {room.view}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-white sm:text-3xl">
                  {room.title}
                </h2>
              </div>

              <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                {safeIdx + 1} / {images.length}
              </span>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {images.map((imgUrl, idx) => (
                <button
                  key={`${room.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative h-16 overflow-hidden rounded-xl border-2 transition-all sm:h-20 ${
                    idx === safeIdx
                      ? "border-[#d6a64c] opacity-100 ring-2 ring-[#d6a64c]/40"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${room.title} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Room Details Body */}
        <div className="p-6 sm:p-8">
          {/* Quick Specs Strip */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#b88635]/15 bg-white p-4 sm:grid-cols-4">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#77727f]">
                Suite Size
              </p>
              <p className="mt-0.5 font-serif text-base font-semibold text-[#171717]">
                {room.size}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#77727f]">
                Capacity
              </p>
              <p className="mt-0.5 font-serif text-base font-semibold text-[#171717]">
                {room.guests}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#77727f]">
                Bedding
              </p>
              <p className="mt-0.5 font-serif text-base font-semibold text-[#171717]">
                {room.bed}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#77727f]">
                Nightly Rate
              </p>
              <p className="mt-0.5 font-serif text-lg font-semibold text-[#b88635]">
                {room.price} / {room.period}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-serif text-xl font-semibold text-[#171717]">
              Suite Overview
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#5c5763] sm:text-base">
              {room.description} Guests also enjoy complimentary welcome
              refreshments, high-speed fiber Wi-Fi, 24/7 concierge care, and
              access to our wellness and dining venues.
            </p>
          </div>

          {/* Amenities & Features */}
          <div className="mt-6">
            <h3 className="font-serif text-lg font-semibold text-[#171717]">
              Included Amenities
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {room.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full border border-[#b88635]/25 bg-white px-4 py-1.5 text-xs font-medium text-[#5c5763]"
                >
                  ✦ {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Action Row */}
          <div className="mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-[#e7d6ba] pt-6 sm:flex-row sm:items-center">
            <div className="text-xs text-[#77727f]">
              Check-in: <strong className="text-[#171717]">2:00 PM</strong> •
              Check-out: <strong className="text-[#171717]">12:00 PM</strong> •
              Free cancellation up to 48 hrs
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[#b88635]/35 bg-white px-5 py-3 text-xs font-semibold text-[#5c5763] transition-colors hover:border-[#b88635] hover:text-[#171717]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onBook?.(room)}
                className="rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:brightness-110"
              >
                Book This Room →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
