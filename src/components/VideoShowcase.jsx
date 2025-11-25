import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/video-showcase.css';

const VideoShowcase = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Featured videos data
  const featuredVideos = [
    {
      id: 1,
      category: 'Wedding',
      title: 'Sarah & Michael Wedding Film',
      description: 'A beautiful celebration of love and togetherness',
      thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
      youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
      duration: '3:45'
    },
    {
      id: 2,
      category: 'Pre-Wedding',
      title: 'Romantic Pre-Wedding Story',
      description: 'Capturing the journey before the big day',
      thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
      youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
      duration: '2:30'
    },
    {
      id: 3,
      category: 'Baby',
      title: 'Little Moments, Big Memories',
      description: 'Celebrating precious baby milestones',
      thumbnail: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80',
      youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
      duration: '2:15'
    }
  ];

  const openVideo = (video) => {
    setSelectedVideo(video);
    document.body.style.overflow = 'hidden';
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="video-showcase-section">
      <div className="video-showcase-bg"></div>
      
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="video-showcase-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="showcase-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            🎬 Our Work in Motion
          </motion.div>
          
          <h2 className="video-showcase-title">Watch Our Latest Films</h2>
          
          <motion.div
            className="title-divider"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          ></motion.div>
          
          <p className="video-showcase-subtitle">
            Experience the magic of our cinematography through these featured films
          </p>
        </motion.div>

        {/* Video Cards Grid */}
        <div className="video-showcase-grid">
          {featuredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              className="showcase-video-card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              onClick={() => openVideo(video)}
            >
              {/* Video Thumbnail */}
              <div className="showcase-thumbnail">
                <img src={video.thumbnail} alt={video.title} loading="lazy" />
                
                {/* Play Overlay */}
                <div className="showcase-play-overlay">
                  <motion.div
                    className="showcase-play-button"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="play-triangle">▶</span>
                  </motion.div>
                </div>

                {/* Duration Badge */}
                <div className="showcase-duration">{video.duration}</div>

                {/* Category Badge */}
                <div className="showcase-category">{video.category}</div>
              </div>

              {/* Video Info */}
              <div className="showcase-video-info">
                <h3 className="showcase-video-title">{video.title}</h3>
                <p className="showcase-video-description">{video.description}</p>
                <div className="showcase-watch-btn">
                  <span>Watch Now</span>
                  <span className="arrow-icon">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          className="showcase-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <a href="/gallery" className="view-all-videos-btn">
            View All Videos
            <span className="btn-arrow">→</span>
          </a>
        </motion.div>
      </div>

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

              {/* Video Header */}
              <div className="video-modal-header">
                <h2 className="video-modal-title">{selectedVideo.title}</h2>
                <p className="video-modal-meta">
                  {selectedVideo.category} • {selectedVideo.duration}
                </p>
              </div>

              {/* YouTube Player */}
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
    </section>
  );
};

export default VideoShowcase;

