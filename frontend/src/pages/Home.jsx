// function Home() {
//   return (
//     <div className="text-center">
//       <h1>🌾 Welcome to Crop Pest Detection</h1>
//       <p>Upload your crop image to detect pests early.</p>


//     </div>
//   );
// }

// export default Home;


// import React from "react";
// import heroImage from "../assets/hero.jpg"; // ye image aapko assets folder me add karni hogi

// function Home() {
//   return (
//     <div className="text-center">
//       <h1 className="my-4">🌾 Welcome to Crop Pest Detection</h1>

//       <div className="card mb-4 mx-auto" style={{ maxWidth: "800px" }}>
//         <img
//           src={heroImage}
//           className="card-img-top"
//           alt="Crop Pest Detection"
//           style={{ maxHeight: "400px", objectFit: "cover" }}
//         />
//         <div className="card-body">
//           <h5 className="card-title">Detect pests early & protect your crops!</h5>
//           <p className="card-text">
//             Our app allows farmers to upload images of their crops and get AI-powered alerts 
//             and solutions for pest problems. Save time, prevent crop damage, and boost productivity.
//           </p>
//           <a href="/upload" className="btn btn-success">
//             Upload Your Crop Image
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Home;




import React from "react";
import './Home.css'
import heroImage from "../assets/hero.jpg"; // image ko assets folder me rakho
import Footer from "../components/Footer";
import { FaUpload, FaServer, FaBrain, FaBell, FaArrowRight } from "react-icons/fa";

function Home() {
  return (
    <div className="bground">
     <center><h1>🌾 Crop Pest Detection</h1></center>
    <div className="container my-5">
      <div className="row align-items-center">
        {/* Left Content */}
        <div className="col-md-6">
          <h1>Solution for farmers</h1>
          <p>
           Our platform empowers farmers to monitor their crops efficiently. By simply uploading a photo of your plant, our AI model analyzes it and provides:

The type of pest affecting your crop

Confidence level of the detection

Severity of infestation

Recommended safe actions to protect your crops

Stay ahead of pest outbreaks, reduce crop damage, and maximize yield—all from your phone or computer.
          </p>
          <a href="/upload" className="btn btn-success">
            Upload Your Crop Image
          </a>
        </div>

        {/* Right Image */}
        <div className="col-md-6 text-center">
          <img
            src={heroImage}
            alt="Crop Pest Detection"
            className="img-fluid rounded"
            style={
              { maxHeight: "400px", objectFit: "cover",borderRadius: "80%" }
            }
          />
        </div>
      </div>
    </div>




      {/* ===== HOW IT WORKS FLOW ===== */}
      <section className="how-it-works container my-5">
        <h3 className="text-center mb-4">How it works</h3>

        {/* row for desktop (flex) and stacked for mobile */}
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between">
          
          {/* Step 1 */}
          <div className="step text-center">
            <div className="icon-circle">
              <FaUpload />
            </div>
            <h5>1. Upload Image</h5>
            <p className="small">
              Farmer uploads a clear photo of the affected leaf/plant using the Upload page or mobile app.
            </p>
          </div>

          {/* Arrow */}
          <div className="d-none d-md-flex align-items-center px-2">
            <FaArrowRight className="flow-arrow" />
          </div>

          {/* Step 2 */}
          <div className="step text-center">
            <div className="icon-circle">
              <FaServer />
            </div>
            <h5>2. Backend Receives</h5>
            <p className="small">
              Image is sent to the backend server where preprocessing (resize, normalize) happens.
            </p>
          </div>

          <div className="d-none d-md-flex align-items-center px-2">
            <FaArrowRight className="flow-arrow" />
          </div>

          {/* Step 3 */}
          <div className="step text-center">
            <div className="icon-circle">
              <FaBrain />
            </div>
            <h5>3. AI Model Analysis</h5>
            <p className="small">
              The ML model analyzes symptoms and returns pest name, confidence and severity.
            </p>
          </div>

          <div className="d-none d-md-flex align-items-center px-2">
            <FaArrowRight className="flow-arrow" />
          </div>

          {/* Step 4 */}
          <div className="step text-center">
            <div className="icon-circle">
              <FaBell />
            </div>
            <h5>4. Result & Alerts</h5>
            <p className="small">
              Result is saved to database, shown to farmer, and alerts (SMS/WhatsApp) are sent if needed.
            </p>
          </div>
        </div>
      </section>

    <Footer/>
    </div>
  );
}

export default Home;
