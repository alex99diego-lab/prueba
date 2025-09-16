
import React from 'react';

interface VideoPlayerProps {
  url: string;
}

const getEmbedUrl = (url: string): string | null => {
  if (!url) return null;
  
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname.includes('youtube.com') || urlObj.hostname.includes('youtu.be')) {
      const videoId = urlObj.hostname.includes('youtu.be')
        ? urlObj.pathname.slice(1)
        : urlObj.searchParams.get('v');
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }
    
    if (urlObj.hostname.includes('drive.google.com')) {
      const match = url.match(/file\/d\/([^/]+)/);
      if (match && match[1]) {
        return `https://drive.google.com/file/d/${match[1]}/preview`;
      }
    }
  } catch (error) {
    console.error("Invalid URL for video player:", error);
    return null;
  }
  
  return null;
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ url }) => {
  const embedUrl = getEmbedUrl(url);

  if (!embedUrl) {
    return (
      <div className="aspect-video w-full bg-gray-200 flex items-center justify-center text-gray-500 rounded-lg">
        <p>Video no disponible o URL no válida.</p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full">
      <iframe
        src={embedUrl}
        title="Participant Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full rounded-lg shadow-md"
      ></iframe>
    </div>
  );
};

export default VideoPlayer;
