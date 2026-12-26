import { useState } from "react";
import { roomsData } from "../../features/rooms/roomsData";

const ITEMS_PER_PAGE = 6;

const categories = [
  "All",
  "Deluxe Rooms",
  "Executive Suites",
  "Presidential",
  "Family Villas",
];

const destinations = [
  "All Destinations",
  "Karachi",
  "Singapore",
  "UAE (Dubai)",
  "Istanbul",
  "Lahore",
  "Islamabad",
];

export const RoomsCollection = ({
  onBookRoom,
  onViewRoom,
  initialDestination = "All Destinations",
  initialGuests = "0",
  searchDates = null,
  onClearSearchParams,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDestination, setSelectedDestination] =
    useState(initialDestination);
  const [minGuests, setMinGuests] = useState(initialGuests);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleDestinationChange = (value) => {
    setSelectedDestination(value);
    setCurrentPage(1);
  };

  const handleGuestChange = (value) => {
    setMinGuests(value);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedDestination("All Destinations");
    setMinGuests("0");
    setSearchQuery("");
    setSortBy("featured");
    setCurrentPage(1);
    onClearSearchParams?.();
  };

  const filteredRooms = roomsData
    .filter((room) => {
      const matchesCategory =
        selectedCategory === "All" || room.category === selectedCategory;

      const matchesDestination =
        selectedDestination === "All Destinations" ||
        room.destination.toLowerCase() === selectedDestination.toLowerCase();

      const minGuestNum = Number(minGuests) || 0;
      const matchesGuests = room.maxGuests >= minGuestNum;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        room.title.toLowerCase().includes(query) ||
        room.destination.toLowerCase().includes(query) ||
        room.view.toLowerCase().includes(query) ||
        room.description.toLowerCase().includes(query) ||
        room.features.some((f) => f.toLowerCase().includes(query));

      return (
        matchesCategory &&
        matchesDestination &&
        matchesGuests &&
        matchesSearch
      );
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.priceValue - b.priceValue;
      if (sortBy === "price-desc") return b.priceValue - a.priceValue;
      if (sortBy === "size-desc") return b.sizeValue - a.sizeValue;
      return 0;
    });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRooms.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedRooms = filteredRooms.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedDestination !== "All Destinations" ||
    minGuests !== "0" ||
    searchQuery.trim() !== "" ||
    sortBy !== "featured" ||
    Boolean(searchDates?.checkIn || searchDates?.checkOut);

  const goToPage = (page) => {
    setCurrentPage(page);
    const el = document.getElementById("rooms-collection");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="rooms-collection"
      className="relative overflow-hidden bg-[#faf7f2] px-5 py-20 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#ead8bd]/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
              ACCOMMODATIONS
            </span>
            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#171717] sm:text-5xl md:text-6xl">
            Curated <span className="text-[#b88635]">Rooms &amp; Suites</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Choose from serene deluxe rooms, club-level suites, and private
            villas tailored for both leisure escapes and executive travel.
          </p>
        </div>

        {/* Active Availability Search Banner (from Home Hero) */}
        {(searchDates?.checkIn ||
          searchDates?.checkOut ||
          selectedDestination !== "All Destinations" ||
          minGuests !== "0") && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d6a64c]/40 bg-[#080d16] px-6 py-4 text-white shadow-md">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-[2px] text-[#e5b45b]">
                Availability Search:
              </span>
              {selectedDestination !== "All Destinations" && (
                <span>
                  Destination:{" "}
                  <strong className="text-[#d6a64c]">
                    {selectedDestination}
                  </strong>
                </span>
              )}
              {searchDates?.checkIn && (
                <span>
                  Check-in:{" "}
                  <strong className="text-white">{searchDates.checkIn}</strong>
                </span>
              )}
              {searchDates?.checkOut && (
                <span>
                  Check-out:{" "}
                  <strong className="text-white">{searchDates.checkOut}</strong>
                </span>
              )}
              {minGuests !== "0" && (
                <span>
                  Guests:{" "}
                  <strong className="text-[#d6a64c]">
                    {minGuests}+ Guests
                  </strong>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="rounded-full border border-[#d6a64c]/50 px-4 py-1.5 text-xs font-medium text-[#f3d28e] transition-colors hover:bg-[#d6a64c] hover:text-[#080d16]"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Top Filter & Search Bar */}
        <div className="mb-8 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm md:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Search Input */}
            <div>
              <label
                htmlFor="room-search"
                className="mb-1.5 block text-xs font-medium text-[#5c5763]"
              >
                Search Suites or Features
              </label>
              <input
                id="room-search"
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search ocean, pool, butler..."
                className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/70 px-4 py-2.5 text-sm text-[#171717] outline-none focus:border-[#b88635]"
              />
            </div>

            {/* Destination Filter */}
            <div>
              <label
                htmlFor="room-destination"
                className="mb-1.5 block text-xs font-medium text-[#5c5763]"
              >
                Destination
              </label>
              <select
                id="room-destination"
                value={selectedDestination}
                onChange={(e) => handleDestinationChange(e.target.value)}
                className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/70 px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#b88635]"
              >
                {destinations.map((dest) => (
                  <option key={dest} value={dest}>
                    {dest}
                  </option>
                ))}
              </select>
            </div>

            {/* Guests Filter */}
            <div>
              <label
                htmlFor="room-guests"
                className="mb-1.5 block text-xs font-medium text-[#5c5763]"
              >
                Guests Capacity
              </label>
              <select
                id="room-guests"
                value={minGuests}
                onChange={(e) => handleGuestChange(e.target.value)}
                className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/70 px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#b88635]"
              >
                <option value="0">Any Guests</option>
                <option value="1">1+ Guests</option>
                <option value="2">2+ Guests</option>
                <option value="3">3+ Guests</option>
                <option value="4">4+ Guests</option>
                <option value="5">5+ Guests</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label
                htmlFor="room-sort"
                className="mb-1.5 block text-xs font-medium text-[#5c5763]"
              >
                Sort By
              </label>
              <select
                id="room-sort"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/70 px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#b88635]"
              >
                <option value="featured">Featured Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="size-desc">Largest Suite Size</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills + Count */}
          <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-[#f0e5d3] pt-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 sm:text-sm ${
                      active
                        ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                        : "border-[#b88635]/20 bg-[#faf7f2] text-[#5c5763] hover:border-[#b88635] hover:text-[#171717]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#77727f]">
              <span>
                Showing{" "}
                <strong className="text-[#171717]">
                  {filteredRooms.length === 0 ? 0 : startIndex + 1}–
                  {Math.min(startIndex + ITEMS_PER_PAGE, filteredRooms.length)}
                </strong>{" "}
                of <strong className="text-[#171717]">{filteredRooms.length}</strong>{" "}
                suites
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="font-semibold text-[#a87516] underline hover:text-[#171717]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Rooms Grid or Empty State */}
        {paginatedRooms.length === 0 ? (
          <div className="rounded-3xl border border-[#b88635]/20 bg-white p-12 text-center shadow-sm">
            <h3 className="font-serif text-2xl font-semibold text-[#171717]">
              No matching rooms or suites found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#77727f]">
              Try adjusting your destination, guest count, or search keyword to
              explore all available Luxury Star accommodations.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-3 text-sm font-medium text-white shadow-md hover:brightness-110"
            >
              Show All Rooms &amp; Suites
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {paginatedRooms.map((room) => (
              <article
                key={room.id}
                onClick={() => onViewRoom?.(room)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onViewRoom?.(room);
                  }
                }}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#b88635]/15 bg-white p-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:border-[#b88635]/50 hover:shadow-xl"
              >
                {/* Image + Badges */}
                <div className="relative h-56 w-full overflow-hidden rounded-2xl">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d16]/55 via-transparent to-transparent" />

                  <span className="absolute left-3.5 top-3.5 rounded-full border border-[#d6a64c]/40 bg-[#080d16]/75 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#f3d28e] backdrop-blur-sm">
                    {room.destination} • {room.tag}
                  </span>

                  <span className="absolute bottom-3.5 left-3.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white/95 backdrop-blur-sm">
                    {room.gallery?.length || 1} Photos • View
                  </span>

                  <div className="absolute bottom-3.5 right-3.5 rounded-xl bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-3.5 py-1.5 text-white shadow-lg">
                    <span className="font-serif text-lg font-semibold">
                      {room.price}
                    </span>
                    <span className="text-xs text-white/90">
                      {" "}
                      / {room.period}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#a87516]">
                    <span>{room.size}</span>
                    <span className="h-1 w-1 rounded-full bg-[#b88635]/60" />
                    <span>{room.guests}</span>
                    <span className="h-1 w-1 rounded-full bg-[#b88635]/60" />
                    <span>{room.bed}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171717] transition-colors group-hover:text-[#b88635]">
                    {room.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-6 text-[#77727f]">
                    {room.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {room.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full bg-[#faf7f2] px-3 py-1 text-xs font-medium text-[#5c5763] ring-1 ring-[#b88635]/15"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#f0e5d3] pt-4">
                    <span className="text-xs text-[#77727f]">
                      View:{" "}
                      <strong className="font-semibold text-[#171717]">
                        {room.view}
                      </strong>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookRoom?.(room);
                      }}
                      className="group/btn inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:brightness-110"
                    >
                      Book Room
                      <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Rooms pagination"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => goToPage(Math.max(1, safePage - 1))}
              disabled={safePage === 1}
              className="rounded-full border border-[#b88635]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#171717] transition-all hover:border-[#b88635] hover:bg-[#b88635] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              ← Previous
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isCurrent = pageNum === safePage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageNum)}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all ${
                    isCurrent
                      ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-md"
                      : "border-[#b88635]/25 bg-white text-[#5c5763] hover:border-[#b88635] hover:text-[#171717]"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => goToPage(Math.min(totalPages, safePage + 1))}
              disabled={safePage === totalPages}
              className="rounded-full border border-[#b88635]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#171717] transition-all hover:border-[#b88635] hover:bg-[#b88635] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              Next →
            </button>
          </nav>
        )}
      </div>
    </section>
  );
};
