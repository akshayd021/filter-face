import React, { useState, useEffect } from "react";
import * as faceapi from "face-api.js";
import FileUpload from "./components/FileUpload";
import Camera from "./components/Camera";
import { loadModels, findMatchingPhotos } from "./components/FaceDetection";

const App = () => {
  const [uploadedImages, setUploadedImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [videoWidth, setVideoWidth] = useState(0); // State for video width
  const [videoHeight, setVideoHeight] = useState(0); // State for video height
  const [cameraStarted, setCameraStarted] = useState(false);

  useEffect(() => {
    const load = async () => {
      await loadModels();
      setModelsLoaded(true); // Indicate that the models have been loaded
    };
    load();
  }, []);

  const handleUpload = (images) => {
    setUploadedImages(images);
  };

  const captureImage = async (videoElement) => {
    if (videoWidth === 0 || videoHeight === 0) {
      alert("Video width/height is not available.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = videoWidth;
    canvas.height = videoHeight;
    const context = canvas.getContext("2d");

    context.drawImage(videoElement, 0, 0, canvas.width, canvas.height);

    const detections = await faceapi
      .detectAllFaces(canvas)
      .withFaceLandmarks()
      .withFaceDescriptors();

    if (detections.length > 0) {
      console.log("Faces detected:", detections.length);
      const scannedDescriptors = detections.map(
        (detection) => detection.descriptor
      );

      const matches = await findMatchingPhotos(
        scannedDescriptors,
        uploadedImages
      );
      setFilteredImages(matches);
    } else {
      alert("No faces detected in the scanned image.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Face Filter App</h1>
      <FileUpload onUpload={handleUpload} />
      <button onClick={() => setCameraStarted(true)}>Start Camera</button>
      {cameraStarted && (
        <Camera
          onCapture={captureImage}
          modelsLoaded={modelsLoaded}
          setVideoWidth={setVideoWidth}
          setVideoHeight={setVideoHeight}
        />
      )}
      <div>
        <h2>Filtered Photos</h2>
        <div className="gallery">
          {filteredImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`filtered-${index}`}
              style={{ width: "100px", margin: "10px" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
