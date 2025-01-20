import * as faceapi from 'face-api.js';

// Load the models from the public models folder
export const loadModels = async () => {
  const MODEL_URL = '/models'; // Path to your model folder (public/models)
  
  // Load all necessary models
  await faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL);
  await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
  await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
};

// Detect face and return the descriptor (feature vector)
// Detect all faces and return their descriptors
export const detectAllFaces = async (image) => {
  const img = await faceapi.fetchImage(image);
  const detections = await faceapi.detectAllFaces(img)
    .withFaceLandmarks()
    .withFaceDescriptors();
  return detections.map((detection) => detection.descriptor); // Return all descriptors
};

// Compare multiple scanned face descriptors with uploaded images
export const findMatchingPhotos = async (scannedDescriptors, uploadedImages) => {
  const matches = [];
  for (const img of uploadedImages) {
    const descriptors = await detectAllFaces(img); // Get all face descriptors from the uploaded image
    for (const scannedDescriptor of scannedDescriptors) {
      for (const descriptor of descriptors) {
        const distance = faceapi.euclideanDistance(scannedDescriptor, descriptor);
        if (distance < 0.6) {
          matches.push(img); // Add image if any face matches
          break;
        }
      }
    }
  }
  return matches;
};



// Detect faces in an image and return if the image contains faces
export const detectFacesInImage = async (image) => {
  const img = await faceapi.fetchImage(image);
  const detections = await faceapi.detectAllFaces(img).withFaceLandmarks().withFaceDescriptors();
  return detections.length > 0;  // Return true if faces are detected, else false
};
