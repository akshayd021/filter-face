import React, { useEffect, useState } from 'react';
import { loadModels, loadAndPreprocessImage } from '../utils/faceDetection';

const FaceDetectionComponent = () => {
  const [isLoading, setIsLoading] = useState(true);  // Track loading state
  const [detections, setDetections] = useState(null);  // Store face detection results

  useEffect(() => {
    const loadFaceAPIModels = async () => {
      setIsLoading(true);  // Set loading to true while models are loading
      await loadModels();  // Load models
      setIsLoading(false);  // Set loading to false after models are loaded
    };

    loadFaceAPIModels();
  }, []);

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      // Use the face detection function with the uploaded image
      const image = URL.createObjectURL(file);  // Create an image URL from the file
      const detectionResults = await loadAndPreprocessImage(image);
      setDetections(detectionResults);  // Set the detection results to state
    }
  };

  return (
    <div>
      <h1>Upload an Image for Face Detection</h1>
      <input type="file" onChange={handleImageUpload} />
      
      {isLoading ? (
        <div>Loading models... Please wait.</div>  // Display loading message while models load
      ) : (
        <div>
          {detections ? (
            <div>
              <h2>Face Detection Results</h2>
              {/* Render detection results */}
              <pre>{JSON.stringify(detections, null, 2)}</pre>
            </div>
          ) : (
            <p>No faces detected yet. Please upload an image.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default FaceDetectionComponent;
