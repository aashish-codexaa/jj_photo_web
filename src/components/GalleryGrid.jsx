import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import '../styles/gallery.css';

const GalleryGrid = ({ showFilters = true, itemCount = 12 }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Wedding', 'Pre-Wedding', 'Baby'];
  
  // Album-based structure with multiple images per album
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
        { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', title: 'Wedding Ceremony' },
        { url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80', title: 'Ring Exchange' },
        { url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80', title: 'Bride and Groom' },
        { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80', title: 'Reception Dance' },
        { url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80', title: 'First Dance' },
        { url: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80', title: 'Wedding Rituals' }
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
        { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80', title: 'Couple Portrait' },
        { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80', title: 'Outdoor Ceremony' },
        { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80', title: 'Romantic Moments' },
        { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80', title: 'Dreamy Shots' },
        { url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80', title: 'Sunset Wedding' }
      ]
    },
    // Pre-Wedding Albums
    {
      id: 3,
      category: 'Pre-Wedding',
      albumTitle: 'Jennifer & David Pre-Wedding',
      coverImage: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80',
      date: 'October 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80', title: 'Romantic Moments' },
        { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80', title: 'Outdoor Shoot' },
        { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80', title: 'Love Story' },
        { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80', title: 'Dreamy Couple' },
        { url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80', title: 'Sunset Photography' }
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
        { url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80', title: 'Beach Pre-Wedding' },
        { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80', title: 'Couple Outdoor' },
        { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80', title: 'Romantic Beach' },
        { url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80', title: 'Sunset Romance' }
      ]
    },
    // Baby Albums
    {
      id: 5,
      category: 'Baby',
      albumTitle: 'Baby Emma Newborn Session',
      coverImage: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
      date: 'December 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80', title: 'Newborn Baby' },
        { url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80', title: 'Baby Milestone' },
        { url: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=800&q=80', title: 'Cute Portrait' },
        { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80', title: 'Baby Sleeping' },
        { url: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=800&q=80', title: 'Family with Baby' }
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
        { url: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80', title: 'First Birthday' },
        { url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80', title: 'Birthday Celebration' },
        { url: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=800&q=80', title: 'Happy Baby' },
        { url: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=800&q=80', title: 'Family Moments' }
      ]
    },
    // Additional Wedding Albums
    {
      id: 7,
      category: 'Wedding',
      albumTitle: 'Neha & Vikram Wedding',
      coverImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
      date: 'October 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80', title: 'Wedding Dance' },
        { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', title: 'Wedding Ceremony' },
        { url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80', title: 'Ring Ceremony' },
        { url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80', title: 'Couple Portrait' },
        { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80', title: 'Reception' }
      ]
    },
    // Additional Pre-Wedding Album
    {
      id: 8,
      category: 'Pre-Wedding',
      albumTitle: 'Kavya & Arjun Love Story',
      coverImage: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&q=80',
      date: 'August 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80', title: 'Dreamy Moments' },
        { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80', title: 'Romantic Shoot' },
        { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80', title: 'Outdoor Love' },
        { url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80', title: 'Sunset Love' },
        { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80', title: 'Love Story' }
      ]
    },
    // Additional Baby Album
    {
      id: 9,
      category: 'Baby',
      albumTitle: 'Baby Mia 6 Months',
      coverImage: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=600&q=80',
      date: 'October 2024',
      imageCount: 5,
      images: [
        { url: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=800&q=80', title: 'Baby Portrait' },
        { url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80', title: 'Newborn Pose' },
        { url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80', title: 'Milestone Shot' },
        { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80', title: 'Sleeping Baby' },
        { url: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=800&q=80', title: 'Family Love' }
      ]
    }
  ];

  // Filter albums based on category
  const filteredAlbums = activeFilter === 'All' 
    ? albums.slice(0, itemCount)
    : albums.filter(album => album.category === activeFilter).slice(0, itemCount);

  const openAlbum = (albumId) => {
    navigate(`/album/${albumId}`);
  };

  return (
    <>
      {showFilters && (
        <motion.div 
          className="gallery-filters"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={index}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.4 + (index * 0.1) }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{category}</span>
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Album Cards Grid */}
      <motion.div 
        className="gallery-grid albums-grid"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredAlbums.map((album, index) => (
          <motion.div
              key={album.id}
              className="album-card"
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.05,
                ease: [0.4, 0, 0.2, 1]
              }}
              whileHover={{ 
                y: -15,
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              onClick={() => openAlbum(album.id)}
            >
            <div className="album-cover">
              <img src={album.coverImage} alt={album.albumTitle} className="album-image" loading="lazy" />
            </div>
            <div className="album-info">
              <h3 className="album-title">{album.albumTitle}</h3>
              <p className="album-category">{album.category}</p>
              <p className="album-date">{album.date}</p>
            </div>
            <div className="album-hover-overlay">
              <div className="album-hover-content">
                <span className="view-album-icon">👁️</span>
                <p>View Album</p>
              </div>
            </div>
          </motion.div>
        ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default GalleryGrid;

