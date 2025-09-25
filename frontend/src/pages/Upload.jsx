
// import { useState } from "react";

// function Upload() {
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [loading, setLoading] = useState(false); // new
//   const [result, setResult] = useState(null); // show result on page

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImage(file);
//       setPreview(URL.createObjectURL(file));
//       setResult(null); // reset previous result
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!image) {
//       alert("Please select an image first!");
//       return;
//     }

//     setLoading(true); // start loading
//     const formData = new FormData();
//     formData.append("file", image);

//     try {
//       const res = await fetch("http://localhost:5000/api/upload", {
//         method: "POST",
//         body: formData,
//       });
//       const data = await res.json();
//       setResult(data); // save result to show on page
//     } catch (err) {
//       console.error(err);
//       alert("Error uploading image!");
//     } finally {
//       setLoading(false); // stop loading
//     }
//   };

//   return (
//     <div>
//       <h2>📤 Upload Crop Image</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <input
//             type="file"
//             className="form-control"
//             accept="image/*"
//             onChange={handleImageChange}
//           />
//         </div>

//         {preview && (
//           <div className="mb-3">
//             <img
//               src={preview}
//               alt="Preview"
//               style={{ maxWidth: "300px", borderRadius: "10px" }}
//             />
//           </div>
//         )}

//         <button type="submit" className="btn btn-success" disabled={loading}>
//           {loading ? "Detecting..." : "Detect Pest"}
//         </button>
//       </form>

//       {/* Show result on page */}
//       {result && (
//         <div className="mt-4">
//           <h4>Detection Result:</h4>
//           <p><strong>Pest:</strong> {result.pest}</p>
//           <p><strong>Confidence:</strong> {result.confidence}</p>
//           <p><strong>Severity:</strong> {result.severity}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Upload;








// import { useState } from "react";
// import './Upload.css'; // we'll create this file

// function Upload() {
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImage(file);
//       setPreview(URL.createObjectURL(file));
//       setResult(null);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!image) {
//       alert("Please select an image first!");
//       return;
//     }

//     setLoading(true);
//     const formData = new FormData();
//     formData.append("file", image);

//     try {
//       const res = await fetch("http://localhost:5000/api/upload", {
//         method: "POST",
//         body: formData,
//       });
//       const data = await res.json();
//       setResult(data);
//     } catch (err) {
//       console.error(err);
//       alert("Error uploading image!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="upload-page">
//       <h2>📤 Upload Crop Image</h2>

//       <div className="upload-card">
//         <form onSubmit={handleSubmit} className="upload-form">
//           <input
//             type="file"
//             accept="image/*"
//             onChange={handleImageChange}
//           />

//           {preview && (
//             <img
//               src={preview}
//               alt="Preview"
//               className="preview-img"
//             />
//           )}

//           <button type="submit" disabled={loading}>
//             {loading ? "Detecting..." : "Detect Pest"}
//           </button>
//         </form>

//         {result && (
//           <div className="result-box">
//             <h3>Detection Result:</h3>
//             <p><strong>Pest:</strong> {result.pest}</p>
//             <p><strong>Confidence:</strong> {result.confidence}</p>
//             <p>
//               <strong>Severity:</strong>{" "}
//               <span className={`severity ${result.severity.toLowerCase()}`}>
//                 {result.severity}
//               </span>
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Upload;







import { useState } from "react";

function Upload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null); // ✅ To show result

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

    const formData = new FormData();
    formData.append("file", image);

    try {
      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data);  // ✅ Save result to state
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

      {result && (
        <div className="mt-3 p-3 border rounded bg-light">
          <h5>Pest: {result.pest}</h5>
          <p>Confidence: {result.confidence}</p>
          <p>Severity: {result.severity}</p>
          <p><strong>Remedy:</strong> {result.remedy}</p>
        </div>
      )}
    </div>
  );
}

export default Upload;
