"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, ChevronLeft, ChevronRight, Clock, Star } from "lucide-react";
import { formatDate, topicOf, type Column } from "@/app/data/columns";

interface ColumnCarouselProps {
  columns: Column[];
}

const ColumnCarousel: React.FC<ColumnCarouselProps> = ({ columns }) => {
  const router = useRouter();
  const totalCards = columns.length;
  const [currentIndex, setCurrentIndex] = useState(
    Math.min(2, Math.max(totalCards - 1, 0)),
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const nextSlide = () => {
    if (totalCards === 0) return;
    setCurrentIndex((prev) => (prev + 1) % totalCards);
  };

  const prevSlide = () => {
    if (totalCards === 0) return;
    setCurrentIndex((prev) => (prev - 1 + totalCards) % totalCards);
  };

  // A side card comes to the front first; the front card opens its column.
  const handleCardClick = (index: number) => {
    if (index === currentIndex) router.push(`/archive/${columns[index].slug}`);
    else setCurrentIndex(index);
  };

  const getCardStyle = (index: number) => {
    const relativePos = index - currentIndex;
    const total = totalCards;

    let normalizedPos = relativePos;
    if (normalizedPos > total / 2) normalizedPos -= total;
    if (normalizedPos < -total / 2) normalizedPos += total;

    const absPos = Math.abs(normalizedPos);

    if (absPos === 0) {
      return {
        transform: "translateX(0px) scale(1) rotateY(0deg)",
        opacity: 1,
        filter: "brightness(1)",
        zIndex: 10,
        ring: "ring-2 ring-[#021B2C]",
        shadow: "0 20px 60px rgba(0, 43, 228, 1)",
        isFeatured: true,
      };
    } else if (absPos === 1) {
      const direction = normalizedPos > 0 ? 1 : -1;
      return {
        transform: `translateX(${direction * 180}px) scale(0.9) rotateY(${-direction * 10}deg)`,
        opacity: 0.6,
        filter: "brightness(0.75)",
        zIndex: 5,
        ring: "ring-1 ring-gray-200",
        shadow: "none",
        isFeatured: false,
      };
    } else if (absPos === 2) {
      const direction = normalizedPos > 0 ? 1 : -1;
      return {
        transform: `translateX(${direction * 360}px) scale(0.85) rotateY(${-direction * 20}deg)`,
        opacity: 0.4,
        filter: "brightness(0.6)",
        zIndex: 2,
        ring: "ring-1 ring-gray-200",
        shadow: "none",
        isFeatured: false,
      };
    } else {
      const direction = normalizedPos > 0 ? 1 : -1;
      const distance = Math.min(absPos, 3);
      return {
        transform: `translateX(${direction * distance * 180}px) scale(${1 - distance * 0.1}) rotateY(${-direction * distance * 15}deg)`,
        opacity: 0,
        filter: "brightness(0.5)",
        zIndex: 1,
        ring: "ring-1 ring-gray-200",
        shadow: "none",
        isFeatured: false,
      };
    }
  };

  // Responsive card dimensions
  const cardWidth = isMobile ? "w-56" : "w-72";
  const cardHeight = isMobile ? "h-[340px]" : "h-[460px]";
  const carouselHeight = isMobile ? "h-[400px]" : "h-[520px]";

  return (
    <>
      <div className="relative w-full">
        <div
          className="flex relative items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className={`absolute left-0 z-20 inline-flex items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-gray-200 hover:bg-[#021B2C] hover:text-white hover:ring-[#021B2C] transition-all duration-300 hover:scale-105 ${
              isMobile ? "h-8 w-8" : "h-12 w-12"
            }`}
            aria-label="Previous"
          >
            <ChevronLeft className={isMobile ? "h-4 w-4" : "h-5 w-5"} />
          </button>

          <div
            className={`relative w-full max-w-4xl ${carouselHeight} flex items-center justify-center`}
          >
            <div
              className="flex transition-transform duration-500 ease-out absolute top-0 right-0 bottom-0 left-0 items-center justify-center"
              style={{ transformStyle: "preserve-3d" }}
            >

              {columns.map((column, index) => {
                const style = getCardStyle(index);
                const isFeatured = style.isFeatured;

                return (
                  <div
                    key={column.id}
                    className={`carousel-card absolute ${cardWidth} ${cardHeight} rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer bg-white ${style.ring} ${isFeatured ? "shadow-2xl" : ""}`}
                    style={{
                      transform: style.transform,
                      opacity: style.opacity,
                      filter: style.filter,
                      zIndex: style.zIndex,
                      boxShadow: style.shadow,
                    }}
                    onClick={() => handleCardClick(index)}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div className="relative w-full h-full">
                      {/* Topic image */}
                      <img
                        src={`${topicOf(column).image}?w=600&h=900&fit=crop`}
                        alt=""
                        className="h-full w-full object-cover"
                      />

                      {/* Gradient Overlay */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-t via-[#021B2C]/50 to-transparent transition-opacity duration-300 ${isFeatured ? "from-[#021B2C]/95" : "from-[#021B2C]/80"}`}
                      />

                      {/* Featured Badge */}
                      {isFeatured && (
                        <div
                          className={`absolute top-3 right-3 ${isMobile ? "top-2 right-2" : ""}`}
                        >
                          <div
                            className={`inline-flex items-center gap-1 rounded-full bg-[#021B2C] px-2 py-1 text-white shadow-lg ${
                              isMobile
                                ? "text-[9px] px-1.5 py-0.5"
                                : "text-xs px-3 py-1.5"
                            }`}
                          >
                            <Star
                              className={`${isMobile ? "h-2 w-2" : "h-3 w-3"} fill-white`}
                            />
                            Selected
                          </div>
                        </div>
                      )}

                      {/* Play Overlay */}
                      <div
                        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                          hoveredIndex === index ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <div
                          className={`rounded-full bg-[#021B2C]/90 ring-2 ring-[#021B2C]/50 backdrop-blur-sm shadow-xl ${
                            isMobile ? "p-3" : "p-4"
                          }`}
                        >
                          <BookOpen
                            className={`text-white ${isMobile ? "h-5 w-5" : "h-8 w-8"}`}
                          />
                        </div>
                      </div>

                      {/* Content */}
                      <div
                        className={`absolute bottom-3 left-3 right-3 ${!isFeatured ? "bottom-3" : "bottom-4"} ${isMobile ? "bottom-2 left-2 right-2" : ""}`}
                      >
                        <div
                          className={`inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-2 py-1 ring-1 ring-white/30 mb-1.5 ${
                            isMobile
                              ? "text-[8px] px-1.5 py-0.5"
                              : "text-xs px-3 py-1.5"
                          }`}
                        >
                          <Clock
                            className={`text-white ${isMobile ? "h-2 w-2" : "h-3 w-3"}`}
                          />
                          <span className="text-white font-medium">
                            {column.minutes} min read
                          </span>
                        </div>
                        <p
                          className={`font-bold text-white tracking-tight ${isFeatured ? (isMobile ? "text-sm mb-0.5" : "text-2xl mb-1") : isMobile ? "text-xs" : "text-lg"}`}
                        >
                          {column.title}
                        </p>
                        {isFeatured && (
                          <p
                            className={`text-white/80 font-medium ${isMobile ? "text-[8px]" : "text-sm"}`}
                          >
                            {formatDate(column.date)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className={`absolute right-0 z-20 inline-flex items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-gray-200 hover:bg-[#021B2C] hover:text-white hover:ring-[#021B2C] transition-all duration-300 hover:scale-105 ${
              isMobile ? "h-8 w-8" : "h-12 w-12"
            }`}
            aria-label="Next"
          >
            <ChevronRight className={isMobile ? "h-4 w-4" : "h-5 w-5"} />
          </button>
        </div>

        {totalCards > 0 && (
          <div className="mt-4 sm:mt-6 text-center">
            <div
              className={`inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-white rounded-full shadow-lg ring-1 ring-gray-200 ${
                isMobile ? "text-xs" : ""
              }`}
            >
              <span className="text-xs sm:text-sm font-medium text-gray-500">
                Read:
              </span>
              <Link
                href={`/archive/${columns[currentIndex].slug}`}
                className="text-xs sm:text-sm font-semibold text-[#021B2C] truncate max-w-[210px] sm:max-w-none hover:underline"
              >
                {columns[currentIndex].title}
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ColumnCarousel;
