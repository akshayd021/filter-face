import React, { useRef, useEffect } from "react";

const Camera = ({ onCapture, modelsLoaded, setVideoWidth, setVideoHeight }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (modelsLoaded) {
      const startVideo = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
          });
          videoRef.current.srcObject = stream;
        } catch (err) {
          console.error("Error accessing camera:", err);
        }
      };

      startVideo();
    }
  }, [modelsLoaded]);

  // Handle video metadata load event to get video dimensions
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const videoWidth = videoRef.current.videoWidth;
      const videoHeight = videoRef.current.videoHeight;
      setVideoWidth(videoWidth);
      setVideoHeight(videoHeight);
    }
  };

  return (
    <div>
      <video
        ref={videoRef}
        autoPlay
        muted
        onLoadedMetadata={handleLoadedMetadata} // Ensure video metadata is loaded
        width="50%"
        height="auto"
      ></video>
      <button onClick={() => onCapture(videoRef.current)}>Capture Image</button>
    </div>
  );
};

export default Camera;
