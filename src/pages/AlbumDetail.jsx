import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/album-detail.css';

const AlbumDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);
  const [album, setAlbum] = useState(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Same albums data as GalleryGrid.jsx
  const albums = [
    // Wedding Albums
    {
      id: 1,
      category: 'Wedding',
      albumTitle: 'Sarah & Michael Wedding',
      coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
      date: 'December 2024',
      imageCount: 6,
      images: [
        { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=90', title: 'Wedding Ceremony' },
        { url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=90', title: 'Ring Exchange' },
        { url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=90', title: 'Bride and Groom' },
        { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=90', title: 'Reception Dance' },
        { url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=90', title: 'First Dance' },
        { url: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1200&q=90', title: 'Wedding Rituals' }
      ]
    },
    {
      id: 2,
      category: 'Wedding',
      albumTitle: 'Priya & Raj Wedding',
      coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&q=80',
      date: 'November 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=90', title: 'Couple Portrait' },
        { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&q=90', title: 'Outdoor Ceremony' },
        { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&q=90', title: 'Romantic Moments' },
        { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1200&q=90', title: 'Dreamy Shots' },
        { url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=1200&q=90', title: 'Sunset Wedding' }
      ]
    },
    {
      id: 3,
      category: 'Pre-Wedding',
      albumTitle: 'Jennifer & David Pre-Wedding',
      coverImage: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80',
      date: 'October 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&q=90', title: 'Romantic Moments' },
        { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&q=90', title: 'Outdoor Shoot' },
        { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=90', title: 'Love Story' },
        { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1200&q=90', title: 'Dreamy Couple' },
        { url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=1200&q=90', title: 'Sunset Photography' }
      ]
    },
    {
      id: 4,
      category: 'Pre-Wedding',
      albumTitle: 'Ananya & Rohan Beach Shoot',
      coverImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80',
      date: 'September 2024',
      imageCount: 4,
      images: [
        { url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&q=90', title: 'Beach Pre-Wedding' },
        { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&q=90', title: 'Couple Outdoor' },
        { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&q=90', title: 'Romantic Beach' },
        { url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=1200&q=90', title: 'Sunset Romance' }
      ]
    },
    {
      id: 5,
      category: 'Baby',
      albumTitle: 'Baby Emma Newborn Session',
      coverImage: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
      date: 'December 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&q=90', title: 'Newborn Baby' },
        { url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1200&q=90', title: 'Baby Milestone' },
        { url: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=1200&q=90', title: 'Cute Portrait' },
        { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=90', title: 'Baby Sleeping' },
        { url: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=1200&q=90', title: 'Family with Baby' }
      ]
    },
    {
      id: 6,
      category: 'Baby',
      albumTitle: 'Little Aarav 1st Birthday',
      coverImage: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&q=80',
      date: 'November 2024',
      imageCount: 4,
      images: [
        { url: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=1200&q=90', title: 'First Birthday' },
        { url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1200&q=90', title: 'Birthday Celebration' },
        { url: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=1200&q=90', title: 'Happy Baby' },
        { url: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=1200&q=90', title: 'Family Moments' }
      ]
    },
    {
      id: 7,
      category: 'Wedding',
      albumTitle: 'Neha & Vikram Wedding',
      coverImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
      date: 'October 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=90', title: 'Wedding Dance' },
        { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=90', title: 'Wedding Ceremony' },
        { url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=90', title: 'Ring Ceremony' },
        { url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=90', title: 'Couple Portrait' },
        { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=90', title: 'Reception' }
      ]
    },
    {
      id: 8,
      category: 'Pre-Wedding',
      albumTitle: 'Kavya & Arjun Love Story',
      coverImage: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&q=80',
      date: 'August 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1200&q=90', title: 'Dreamy Moments' },
        { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&q=90', title: 'Romantic Shoot' },
        { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&q=90', title: 'Outdoor Love' },
        { url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=1200&q=90', title: 'Sunset Love' },
        { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=90', title: 'Love Story' }
      ]
    },
    {
      id: 9,
      category: 'Baby',
      albumTitle: 'Baby Mia 6 Months',
      coverImage: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=600&q=80',
      date: 'October 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=1200&q=90', title: 'Baby Portrait' },
        { url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&q=90', title: 'Newborn Pose' },
        { url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1200&q=90', title: 'Milestone Shot' },
        { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=90', title: 'Sleeping Baby' },
        { url: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=1200&q=90', title: 'Family Love' }
      ]
    }
  ];

  // Find album by ID
  useEffect(() => {
    const foundAlbum = albums.find(a => a.id === parseInt(id));
    if (foundAlbum) {
      setAlbum(foundAlbum);
    } else {
      // Redirect to gallery if album not found
      navigate('/gallery');
    }
  }, [id, navigate]);

  const openLightbox = (index) => {
    setCurrentImage(index);
    setIsLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    document.body.style.overflow = 'auto';
  }, []);

  const nextImage = useCallback(() => {
    if (album) {
      setCurrentImage((prev) => (prev + 1) % album.images.length);
    }
  }, [album]);

  const prevImage = useCallback(() => {
    if (album) {
      setCurrentImage((prev) => (prev - 1 + album.images.length) % album.images.length);
    }
  }, [album]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') closeLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, nextImage, prevImage, closeLightbox]);

  // Touch swipe support for lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) nextImage();
      if (touchStartX - touchEndX < -50) prevImage();
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isLightboxOpen, nextImage, prevImage]);

  if (!album) {
    return (
      <div className="album-loading">
        <div className="spinner"></div>
        <p>Loading album...</p>
      </div>
    );
  }

  return (
    <div className="album-detail-page">
      {/* Album Header */}
      <motion.div 
        className="album-detail-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <Link to="/gallery" className="back-to-gallery">
            <span className="back-arrow">←</span> Back to Gallery
          </Link>
          <h1 className="album-detail-title">{album.albumTitle}</h1>
          <p className="album-detail-meta">
            <span className="album-category-badge">{album.category}</span>
            <span className="album-date-text">{album.date}</span>
            <span className="album-photo-count">{album.imageCount} Photos</span>
          </p>
        </div>
      </motion.div>

      {/* Images Grid - Alternating Layout */}
      <motion.div 
        className="album-images-grid-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="container">
          <div className="images-grid-alternating">
            {album.images.map((img, idx) => {
              // Every 3rd image (0, 3, 6, ...) is large, others are in pairs
              const isLarge = idx % 3 === 0;
              const isInPair = idx % 3 !== 0;
              const pairIndex = Math.floor((idx - 1) / 3);
              
              // Skip rendering if it's the second image of a pair (will be rendered with first)
              if (isInPair && idx % 3 === 2) {
                return null;
              }
              
              // Render large image
              if (isLarge) {
                return (
                  <motion.div
                    key={idx}
                    className="grid-image-item large-image"
                    onClick={() => openLightbox(idx)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ scale: 1.02, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <img src={img.url} alt={img.title} loading="lazy" />
                  </motion.div>
                );
              }
              
              // Render pair of small images
              if (isInPair && idx % 3 === 1) {
                const nextImg = album.images[idx + 1];
                return (
                  <div key={`pair-${pairIndex}`} className="image-pair-container">
                    <motion.div
                      className="grid-image-item small-image"
                      onClick={() => openLightbox(idx)}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      whileHover={{ scale: 1.02, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <img src={img.url} alt={img.title} loading="lazy" />
                    </motion.div>
                    {nextImg && (
                      <motion.div
                        className="grid-image-item small-image"
                        onClick={() => openLightbox(idx + 1)}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: (idx + 1) * 0.05 }}
                        whileHover={{ scale: 1.02, y: -3 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <img src={nextImg.url} alt={nextImg.title} loading="lazy" />
                      </motion.div>
                    )}
                  </div>
                );
              }
              
              return null;
            })}
          </div>
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div 
            className="lightbox-overlay"
            onClick={closeLightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Close Button */}
              <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
                ✕
              </button>

              {/* Main Image */}
              <div className="lightbox-image-container">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage}
                    src={album.images[currentImage].url}
                    alt={album.images[currentImage].title}
                    className="lightbox-image"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 300,
                      damping: 30
                    }}
                  />
                </AnimatePresence>

                {/* Navigation Arrows */}
                <button className="lightbox-nav lightbox-prev" onClick={prevImage} aria-label="Previous">
                  ‹
                </button>
                <button className="lightbox-nav lightbox-next" onClick={nextImage} aria-label="Next">
                  ›
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Call to Action */}
      <motion.div 
        className="album-cta-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="container text-center">
          <h3>Love What You See?</h3>
          <p>Let's create beautiful memories together</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn-primary">Book a Session</Link>
            <Link to="/gallery" className="btn-secondary">View More Albums</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AlbumDetail;

