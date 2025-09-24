import { useState } from "react";

function Upload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please select an image first!");
      return;
    }

    // Image को backend भेजने के लिए FormData
    const formData = new FormData();
    formData.append("file", image);

    try {
      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      alert(`Pest: ${data.pest}, Confidence: ${data.confidence}`);
    } catch (err) {
      console.error(err);
      alert("Error uploading image!");
    }
  };

  return (
    <div>
      <h2>📤 Upload Crop Image</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        {preview && (
          <div className="mb-3">
            <img
              src={preview}
              alt="Preview"
              style={{ maxWidth: "300px", borderRadius: "10px" }}
            />
          </div>
        )}

        <button type="submit" className="btn btn-success">
          Detect Pest
        </button>
      </form>
    </div>
  );
}

export default Upload;
