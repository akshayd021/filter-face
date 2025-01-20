import * as faceapi from "face-api.js";

// Function to load models
export const loadModels = async () => {
  const MODEL_URL = "/models"; // Path to the models in the public folder

  await faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL);
  await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
  await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);

  console.log("Models loaded successfully!");
};

// Function to preprocess image and perform face detection
export const loadAndPreprocessImage = async (image) => {
  const img = await faceapi.fetchImage(image);

  // Resize the image to match the model's expected input size
  const resizedImage = faceapi.resizeResults(img, { width: 512, height: 256 });

  // Perform face detection or other model inference here
  const detections = await faceapi
    .detectAllFaces(resizedImage)
    .withFaceLandmarks()
    .withFaceDescriptors();

  return detections;
};
