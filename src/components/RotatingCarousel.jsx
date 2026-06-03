"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export default function RotatingCarousel({
  slides,
  autoPlay = true,
  interval = 5500,
}) {
  const [rotation, setRotation] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [layout, setLayout] = useState({
    size: 650,
    cardWidth: 340,
    cardHeight: 450,
    depth: 320,
    glowSize: 384,
  });
  const containerRef = useRef(null);
  const interactionRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startRotation: 0,
  });

  useEffect(() => {
    const updateLayout = () => {
      const viewportWidth = window.innerWidth;
      const size = Math.min(viewportWidth * 0.92, 650);
      const scale = size / 650;

      setLayout({
        size,
        cardWidth: 340 * scale,
        cardHeight: 450 * scale,
        depth: 320 * scale,
        glowSize: 384 * scale,
      });
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);

    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  useEffect(() => {
    if (!autoPlay || slides.length <= 1 || isInteracting) return;

    const timer = setInterval(() => {
      setRotation((prev) => prev - 360 / slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [slides.length, autoPlay, interval, isInteracting]);

  const angleStep = 360 / slides.length;
  const rotateBy = (direction = 1) => {
    setRotation((prev) => prev + direction * angleStep);
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;

    interactionRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startRotation: rotation,
    };
    setIsInteracting(true);

    if (event.currentTarget.setPointerCapture) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event) => {
    if (!interactionRef.current.active) return;

    const deltaX = event.clientX - interactionRef.current.startX;
    setRotation(interactionRef.current.startRotation + deltaX * 0.35);
  };

  const handleWheel = (event) => {
    const horizontalDelta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.shiftKey
          ? event.deltaY
          : 0;

    if (!horizontalDelta) return;

    event.preventDefault();

    if (horizontalDelta > 0) {
      rotateBy(1);
    } else {
      rotateBy(-1);
    }
  };

  const endInteraction = () => {
    interactionRef.current.active = false;
    interactionRef.current.pointerId = null;
    setIsInteracting(false);
  };

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endInteraction}
      onPointerCancel={endInteraction}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !interactionRef.current.active) {
          setIsInteracting(false);
        }
      }}
      className="
        relative
        mx-auto
        flex
        items-center
        justify-center
      "
      style={{
        perspective: "1800px",
        touchAction: "none",
        width: `${layout.size}px`,
        height: `${layout.size}px`,
      }}
    >
      {/* Glow */}
      <div
        className="absolute bg-[#d4af37]/20 rounded-full blur-3xl"
        style={{
          width: `${layout.glowSize}px`,
          height: `${layout.glowSize}px`,
        }}
      />

      {/* Rotating Ring */}
      <motion.div
        animate={{
          rotateY: rotation,
        }}
        transition={{
          duration: isInteracting ? 0.12 : 1.4,
          ease: "easeInOut",
        }}
        className="relative w-full h-full"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {slides.map((slide, index) => {
          const angle = index * angleStep;

          return (
            <div
              key={index}
              className="absolute left-1/2 top-1/2"
              style={{
                width: `${layout.cardWidth}px`,
                height: `${layout.cardHeight}px`,
                transform: `
                  translate(-50%, -50%)
                  rotateY(${angle}deg)
                  translateZ(${layout.depth}px)
                `,
                transformStyle: "preserve-3d",
              }}
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                }}
                className="
                  relative
                  w-full
                  h-full
                  rounded-3xl
                  overflow-hidden
                  border
                  border-white/10
                  shadow-2xl
                  group
                "
              >
                {/* Image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1729] via-[#0f172980] to-transparent" />

                {/* Gold Border */}
                <div className="absolute inset-0 border border-[#d4af37]/30 rounded-3xl" />

                {/* Content */}
                <div className="absolute bottom-0 !p-4 sm:!p-6">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#d4af37] !mb-2">
                    {slide.title}
                  </h3>

                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {slide.description}
                  </p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      <button
        type="button"
        aria-label="Rotate carousel left"
        onClick={() => rotateBy(-1)}
        className="
          absolute
          left-2
          sm:left-4
          top-1/2
          -translate-y-1/2
          z-20
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-full
          border
          border-white/20
          bg-[#0f1729]/70
          text-white
          backdrop-blur-sm
          transition
          hover:bg-[#0f1729]/90
          hover:scale-105
        "
      >
        <span className="text-xl leading-none">‹</span>
      </button>

      <button
        type="button"
        aria-label="Rotate carousel right"
        onClick={() => rotateBy(1)}
        className="
          absolute
          right-2
          sm:right-4
          top-1/2
          -translate-y-1/2
          z-20
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-full
          border
          border-white/20
          bg-[#0f1729]/70
          text-white
          backdrop-blur-sm
          transition
          hover:bg-[#0f1729]/90
          hover:scale-105
        "
      >
        <span className="text-xl leading-none">›</span>
      </button>
    </div>
  );
}
