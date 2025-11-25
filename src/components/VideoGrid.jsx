import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/gallery.css';

const VideoGrid = ({ showFilters = true, itemCount = 12 }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const categories = ['All', 'Wedding', 'Pre-Wedding', 'Baby'];
  
  // Video albums data with YouTube embed URLs
  const videoAlbums = [
    // Wedding Videos
    {
      id: 1,
      category: 'Wedding',
      title: 'Sarah & Michael Wedding Film',
      thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
      duration: '3:45',
      date: 'December 2024',
      views: '1.2K'
    },
    {
      id: 2,
      category: 'Wedding',
      title: 'Priya & Raj Wedding Highlights',
      thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ',
      duration: '4:15',
      date: 'November 2024',
      views: '980'
    },
    {
      id: 3,
      category: 'Wedding',
      title: 'Neha & Vikram Wedding Story',
      thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ',
      duration: '5:20',
      date: 'October 2024',
      views: '1.5K'
    },
    // Pre-Wedding Videos
    {
      id: 4,
      category: 'Pre-Wedding',
      title: 'Jennifer & David Love Story',
      thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ',
      duration: '2:30',
      date: 'October 2024',
      views: '850'
    },
    {
      id: 5,
      category: 'Pre-Wedding',
      title: 'Ananya & Rohan Beach Romance',
      thumbnail: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ',
      duration: '3:10',
      date: 'September 2024',
      views: '720'
    },
    {
      id: 6,
      category: 'Pre-Wedding',
      title: 'Kavya & Arjun Pre-Wedding Film',
      thumbnail: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ',
      duration: '2:45',
      date: 'August 2024',
      views: '1.1K'
    },
    // Baby Videos
    {
      id: 7,
      category: 'Baby',
      title: 'Baby Emma First Year Journey',
      thumbnail: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ',
      duration: '4:00',
      date: 'December 2024',
      views: '650'
    },
    {
      id: 8,
      category: 'Baby',
      title: 'Little Aarav Birthday Celebration',
      thumbnail: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ',
      duration: '3:30',
      date: 'November 2024',
      views: '540'
    },
    {
      id: 9,
      category: 'Baby',
      title: 'Baby Mia Newborn Moments',
      thumbnail: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=600&q=80',
      youtubeId: 'dQw4w9WgXcQ',
      duration: '2:15',
      date: 'October 2024',
      views: '890'
    }
  ];

  // Filter videos based on category
  const filteredVideos = activeFilter === 'All' 
    ? videoAlbums.slice(0, itemCount)
    : videoAlbums.filter(video => video.category === activeFilter).slice(0, itemCount);

  const openVideo = (video) => {
    setSelectedVideo(video);
    document.body.style.overflow = 'hidden';
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    document.body.style.overflow = 'auto';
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

      {/* Video Cards Grid */}
      <motion.div 
        className="gallery-grid albums-grid"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              className="album-card video-card"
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
              onClick={() => openVideo(video)}
            >
              <div className="album-cover video-thumbnail">
                <img src={video.thumbnail} alt={video.title} className="album-image" loading="lazy" />
                
                {/* Play Button Overlay */}
                <div className="video-play-overlay">
                  <div className="play-button">
                    <span className="play-icon">▶</span>
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="video-duration">{video.duration}</div>
              </div>

              <div className="album-info video-info">
                <h3 className="album-title">{video.title}</h3>
                <p className="album-category">{video.category}</p>
                <div className="video-meta">
                  <span className="video-date">📅 {video.date}</span>
                  <span className="video-views">👁️ {video.views} views</span>
                </div>
              </div>

              <div className="album-hover-overlay">
                <div className="album-hover-content">
                  <span className="view-album-icon">▶️</span>
                  <p>Watch Video</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            className="video-modal-overlay"
            onClick={closeVideo}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="video-modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ 
                type: "spring",
                stiffness: 300,
                damping: 25
              }}
            >
              {/* Close Button */}
              <button className="video-modal-close" onClick={closeVideo}>
                ✕
              </button>

              {/* Video Title */}
              <div className="video-modal-header">
                <h2 className="video-modal-title">{selectedVideo.title}</h2>
                <p className="video-modal-meta">
                  {selectedVideo.category} • {selectedVideo.date} • {selectedVideo.duration}
                </p>
              </div>

              {/* YouTube Video Player */}
              <div className="video-player-container">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="youtube-player"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VideoGrid;

