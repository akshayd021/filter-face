import React, { useState } from "react";

const FileUpload = ({ onUpload }) => {
  const [images, setImages] = useState([]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map((file) => URL.createObjectURL(file));

    setImages((prevImages) => [...prevImages, ...imageUrls]);  // Append the new images to the existing state
    onUpload([...images, ...imageUrls]);  // Pass the updated image URLs to the parent component
  };

  return (
    <div>
      <h2>Upload Photos</h2>
      <input type="file" multiple accept="image/*" onChange={handleFileChange} />
      <div className="gallery">
        {images.map((img, index) => (
          <img key={index} src={img} alt={`uploaded-${index}`} style={{ width: "100px", margin: "10px" }} />
        ))}
      </div>
    </div>
  );
};

export default FileUpload;
