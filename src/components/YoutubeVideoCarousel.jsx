import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player/youtube';

const sampleVideos = [
  { video_id: 'lf3_zzj2T9M', title: 'Israeli strikes kill more than 70 in northern Gaza', end: 277.92, start: 202.64 },
  { video_id: 'mfEYP72J-GU&t=57s', title: "Drone 'launched towards' Israeli PM Benjamin Netanyahu's home", end: 22.00, start: 20.64 },
  // Add more videos with different start and end times if needed
];

function YouTubeVideoCarousel({ videos = sampleVideos }) {
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const playerRefs = useRef({});

  useEffect(() => {
    const handleMouseLeave = () => setHoveredVideo(null);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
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
    <div className="w-full overflow-x-auto h-[200px]">
      <div className="flex space-x-4 p-4 min-w-max h-full">
        {videos.map((video) => (
          <div
            key={`${video.video_id}-${video.start}-${video.end}`}  // Unique key based on video_id, start, and end
            className="w-[300px] h-[170px] flex-none h-full"
            onMouseEnter={() => handleMouseEnter(video.video_id, video.start)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="relative aspect-video rounded-md overflow-hidden">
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
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white">
                  <span className="text-sm font-medium text-center px-2">{video.title}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
        /* Hide scrollbar by default */
        .overflow-x-auto {
            scrollbar-width: none; /* Firefox */
        }
        
        .overflow-x-auto::-webkit-scrollbar {
            display: none; /* Chrome, Safari, Opera */
        }

        /* Show scrollbar on hover */
        .overflow-x-auto:hover::-webkit-scrollbar {
            display: block; /* Show scrollbar on hover */
            height: 6px;
        }

        .overflow-x-auto:hover::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
        }

        .overflow-x-auto:hover::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 4px;
        }

        .overflow-x-auto:hover::-webkit-scrollbar-thumb:hover {
            background: #555;
        }
      `}</style>
    </div>
  );
}

export default YouTubeVideoCarousel;
