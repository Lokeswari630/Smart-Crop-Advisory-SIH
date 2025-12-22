import React, { useRef, useState } from "react";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./DiseaseDetection.css";

const DiseaseDetection = ({ onBack }) => {
  const navigate = useNavigate();
  const [selectedCrop, setSelectedCrop] = useState("");
  const [diseaseImage, setDiseaseImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [resultText, setResultText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const openRouterKey = process.env.REACT_APP_OPENROUTER_API_KEY || "";

  const handlePickFile = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setDiseaseImage(url);
  };

  const handleAnalyze = async () => {
    setError("");
    setResultText("");

    if (!selectedCrop) {
      setError("Please select a crop first.");
      return;
    }
    if (!imageFile) {
      setError("Please upload an image first.");
      return;
    }
    if (!openRouterKey) {
      setError("OpenRouter API key not found. Set REACT_APP_OPENROUTER_API_KEY (or VITE_OPENROUTER_API_KEY) and restart the dev server.");
      return;
    }

    setIsLoading(true);
    try {
      const prompt = `A farmer uploaded a crop leaf image for disease detection.\nCrop: ${selectedCrop}.\nNote: The UI has an image file uploaded, but you cannot actually view the image contents here.\nProvide: (1) Most likely diseases/pests for ${selectedCrop} (2) simple symptoms checklist for the farmer to confirm (3) immediate treatment steps (4) prevention steps. Keep it practical and concise.`;

      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openRouterKey}`,
          "HTTP-Referer": window.location.origin,
          "X-Title": "Smart Crop Advisory",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.1-8b-instruct",
          messages: [
            { role: "system", content: "You are a helpful agriculture assistant." },
            { role: "user", content: prompt },
          ],
          temperature: 0.4,
        }),
      });

      if (!res.ok) {
        const raw = await res.text();
        throw new Error(raw || `Request failed (${res.status})`);
      }

      const data = await res.json();
      const content = data?.choices?.[0]?.message?.content;
      if (!content) throw new Error("No response content from OpenRouter.");
      setResultText(content);
    } catch (e) {
      setError(e?.message || "Failed to analyze.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="service-detail-container">
      <div className="service-header">
        <button 
          className="back-btn"
          onClick={() => navigate("/farmer/crop-advisory")}
        >
          <ArrowLeft className="back-icon" />
          Back
        </button>
        <h2 className="service-title">Disease Detection</h2>
      </div>

      <div className="service-card">
        <div className="form-group">
          <label htmlFor="crop-select">Select Crop</label>
          <select 
            id="crop-select" 
            className="form-select"
            value={selectedCrop} 
            onChange={(e) => setSelectedCrop(e.target.value)}
          >
            <option value="">Choose your crop</option>
            <option value="rice">Rice</option>
            <option value="wheat">Wheat</option>
            <option value="sugarcane">Sugarcane</option>
            <option value="cotton">Cotton</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Upload Crop Image</label>
          <div className="image-upload-area">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            {diseaseImage ? (
              <div className="image-preview">
                <img src={diseaseImage} alt="Uploaded crop" />
                <button 
                  className="outline-btn"
                  onClick={() => setDiseaseImage(null)}
                >
                  Remove Image
                </button>
              </div>
            ) : (
              <div className="upload-placeholder">
                <div className="upload-icon">
                  <AlertTriangle className="icon" />
                </div>
                <p className="upload-text">Tap to take a photo or upload image</p>
                <div className="upload-buttons">
                  <button className="outline-btn small" type="button" onClick={handlePickFile}>Camera</button>
                  <button className="outline-btn small" type="button" onClick={handlePickFile}>Upload</button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <button 
          className="primary-btn full-width" 
          disabled={!selectedCrop}
          onClick={handleAnalyze}
        >
          {isLoading ? "Analyzing..." : "Analyze for Diseases"}
        </button>

        {error && (
          <div className="result-card error">
            <div className="result-details">
              <p>{error}</p>
            </div>
          </div>
        )}
        
        {resultText && (
          <div className="result-card error">
            <div className="result-header">
              <AlertTriangle className="result-icon" />
              <div className="result-content">
                <h4>AI Analysis</h4>
              </div>
            </div>
            <div className="result-details">
              <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{resultText}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseaseDetection;