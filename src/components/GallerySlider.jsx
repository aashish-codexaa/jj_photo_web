import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/gallery-slider.css';

const GallerySlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const galleryImages = [
    { id: 1, category: 'Wedding', title: 'Beautiful Wedding Ceremony', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80' },
    { id: 2, category: 'Pre-Wedding', title: 'Romantic Pre-Wedding Moments', url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80' },
    { id: 3, category: 'Baby', title: 'Adorable Newborn Baby', url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80' },
    { id: 4, category: 'Wedding', title: 'Wedding Ring Exchange', url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80' },
    { id: 5, category: 'Pre-Wedding', title: 'Couple Outdoor Shoot', url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80' },
    { id: 6, category: 'Baby', title: 'Baby Milestone Session', url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80' },
    { id: 7, category: 'Wedding', title: 'Bride and Groom Portrait', url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80' },
    { id: 8, category: 'Pre-Wedding', title: 'Love Story Pre-Wedding', url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80' },
    { id: 9, category: 'Baby', title: 'Cute Baby Portrait', url: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=800&q=80' },
    { id: 10, category: 'Wedding', title: 'Wedding Celebration', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80' },
    { id: 11, category: 'Pre-Wedding', title: 'Dreamy Couple Moments', url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80' },
    { id: 12, category: 'Baby', title: 'Sweet Baby Sleeping', url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80' },
  ];

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
  }, [galleryImages.length]);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  return (
    <div className="gallery-slider-wrapper">
      <div className="slider-container">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 },
            }}
            className="slider-slide"
          >
            <div className="slide-image-wrapper">
              <img 
                src={galleryImages[currentIndex].url} 
                alt={galleryImages[currentIndex].title}
                className="slide-image"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button 
          className="slider-nav slider-prev" 
          onClick={prevSlide}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <span>‹</span>
        </button>
        <button 
          className="slider-nav slider-next" 
          onClick={nextSlide}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <span>›</span>
        </button>

        {/* Play/Pause Button */}
        <button 
          className="slider-play-pause"
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
        >
          {isAutoPlaying ? '⏸' : '▶'}
        </button>
      </div>

      {/* Progress Bar */}
      {/* <div className="slider-progress-container">
        <motion.div 
          className="slider-progress-bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isAutoPlaying ? 1 : 0 }}
          transition={{ duration: 4, ease: "linear" }}
          key={currentIndex}
        />
      </div> */}

      {/* Dots Indicator */}
      {/* <div className="slider-dots">
        {galleryImages.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => {
              goToSlide(index);
              setIsAutoPlaying(false);
            }}
          >
            <span></span>
          </button>
        ))}
      </div> */}
    </div>
  );
};

export default GallerySlider;

