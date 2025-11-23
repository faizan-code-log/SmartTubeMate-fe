import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player/youtube';

const sampleVideos = [
  { video_id: 'lf3_zzj2T9M', title: 'Israeli strikes kill more than 70 in northern Gaza', end: 277.92, start: 202.64 },
  { video_id: 'mfEYP72J-GU&t=57s', title: "Drone 'launched towards' Israeli PM Benjamin Netanyahu's home", end: 22.00, start: 20.64 },
  // Add more videos with different start and end times if needed
];

function YouTubeVideoCarousel({ videos = sampleVideos }) {
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const [isScrollbarHovered, setIsScrollbarHovered] = useState(false);
  const playerRefs = useRef({});
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseLeave = () => setHoveredVideo(null);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  // Detect scrollbar hover
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const mouseY = e.clientY - rect.top;
      const containerHeight = rect.height;
      const scrollbarHeight = 8; // Scrollbar height
      const threshold = 10; // Extra threshold for easier detection
      
      // Check if mouse is near the bottom where scrollbar is
      if (mouseY >= containerHeight - scrollbarHeight - threshold && mouseY <= containerHeight) {
        setIsScrollbarHovered(true);
      } else {
        setIsScrollbarHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsScrollbarHovered(false);
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleMouseEnter = (videoId, startTime) => {
    setHoveredVideo(`${videoId}-${startTime}`); // Set a unique identifier for the hovered video
    const player = playerRefs.current[`${videoId}-${startTime}`];
    if (player) {
      player.seekTo(startTime);
    }
  };

  const handleMouseLeave = () => {
    setHoveredVideo(null);
  };

  const handleProgress = (videoId, startTime, progress) => {
    const video = videos.find((v) => v.video_id === videoId && v.start === startTime);
    if (progress.playedSeconds >= video.end) {
      playerRefs.current[`${videoId}-${startTime}`]?.pause();
    }
  };

  if (videos.length === 0) {
    return <div className="text-center p-4 text-gray-500">No videos available</div>;
  }

  return (
    <div 
      ref={containerRef}
      className={`video-carousel-container ${isScrollbarHovered ? 'scrollbar-hovered' : ''}`}
    >
      <div className="video-carousel-scroll">
        {videos.map((video) => (
          <div
            key={`${video.video_id}-${video.start}-${video.end}`}  // Unique key based on video_id, start, and end
            className="video-item"
            onMouseEnter={() => handleMouseEnter(video.video_id, video.start)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="video-wrapper">
              <ReactPlayer
                ref={(player) => (playerRefs.current[`${video.video_id}-${video.start}`] = player)}
                url={`https://www.youtube.com/watch?v=${video.video_id}`}
                width="100%"
                height="100%"
                playing={hoveredVideo === `${video.video_id}-${video.start}`} // Play only if this specific video segment is hovered
                muted={true}
                controls={true}
                onReady={() => {
                  const player = playerRefs.current[`${video.video_id}-${video.start}`];
                  player.seekTo(video.start);
                }}
                onProgress={(progress) => handleProgress(video.video_id, video.start, progress)}
                config={{
                  youtube: {
                    playerVars: { showinfo: 1, modestbranding: 1 },
                  },
                }}
              />
              {hoveredVideo !== `${video.video_id}-${video.start}` && (
                <div className="video-overlay">
                  <span className="video-title">{video.title}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default YouTubeVideoCarousel;
