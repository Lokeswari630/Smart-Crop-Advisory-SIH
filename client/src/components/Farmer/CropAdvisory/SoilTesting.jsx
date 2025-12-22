import React, { useRef, useState } from "react";
import { ArrowLeft, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./SoilTesting.css";

const SoilTesting = ({ onBack }) => {
  const navigate = useNavigate();
  const reportInputRef = useRef(null);
  const [reportFile, setReportFile] = useState(null);
  const [resultText, setResultText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const openRouterKey = process.env.REACT_APP_OPENROUTER_API_KEY || "";

  const handlePickReport = () => {
    if (reportInputRef.current) reportInputRef.current.click();
  };

  const handleReportChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReportFile(file);
    setResultText("");
    setError("");
  };

  const handleAnalyzeReport = async () => {
    setError("");
    setResultText("");

    if (!reportFile) {
      setError("Please upload a soil report first.");
      return;
    }

    if (!openRouterKey) {
      setError("OpenRouter API key not found. Set REACT_APP_OPENROUTER_API_KEY (or VITE_OPENROUTER_API_KEY) and restart the dev server.");
      return;
    }

    setIsLoading(true);
    try {
      const prompt = `A farmer uploaded a soil test report file named '${reportFile.name}'.\n\nNote: You cannot view the contents of the file here.\nProvide: (1) what key values to look for in soil reports (pH, NPK, EC, organic carbon, micronutrients) (2) practical fertilizer recommendations (3) crop suitability guidance (4) what follow-up questions to ask the farmer. Keep it concise.`;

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
      setError(e?.message || "Failed to analyze soil report.");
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
        <h2 className="service-title">Soil Testing</h2>
      </div>

      <div className="service-card">
        <input
          ref={reportInputRef}
          type="file"
          accept="application/pdf,image/*"
          style={{ display: "none" }}
          onChange={handleReportChange}
        />

        <div className="action-buttons">
          <button className="primary-btn large">
            <MapPin className="btn-icon" />
            <div className="btn-content">
              <p className="btn-title">Book Nearest Lab</p>
              <p className="btn-subtitle">Find labs in your area</p>
            </div>
          </button>
          
          <button className="outline-btn large" type="button" onClick={handlePickReport}>
            <div className="btn-icon">
              <span className="file-icon">📄</span>
            </div>
            <div className="btn-content">
              <p className="btn-title">Upload Soil Report</p>
              <p className="btn-subtitle">{reportFile ? reportFile.name : "Get AI analysis"}</p>
            </div>
          </button>
        </div>

        <button
          className="primary-btn full-width"
          type="button"
          onClick={handleAnalyzeReport}
          disabled={!reportFile || isLoading}
          style={{ marginTop: "1rem" }}
        >
          {isLoading ? "Analyzing..." : "Analyze Soil Report"}
        </button>

        {error && (
          <div className="recommendation-card info" style={{ marginTop: "1rem" }}>
            <h5>Error:</h5>
            <p style={{ margin: 0 }}>{error}</p>
          </div>
        )}

        {resultText && (
          <div className="recommendation-card info" style={{ marginTop: "1rem" }}>
            <h5>AI Recommendations:</h5>
            <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{resultText}</pre>
          </div>
        )}
        
        {/* Sample Soil Analysis */}
        <div className="soil-analysis">
          <h3 className="section-title">Latest Soil Analysis</h3>
          
          <div className="soil-stats">
            <div className="soil-stat success">
              <p className="stat-value">7.2</p>
              <p className="stat-label">pH Level</p>
              <span className="stat-badge">Good</span>
            </div>
            
            <div className="soil-stat warning">
              <p className="stat-value">Medium</p>
              <p className="stat-label">Nitrogen</p>
              <span className="stat-badge">Fair</span>
            </div>
            
            <div className="soil-stat error">
              <p className="stat-value">Low</p>
              <p className="stat-label">Phosphorus</p>
              <span className="stat-badge">Need Attention</span>
            </div>
          </div>
          
          <div className="recommendation-card info">
            <h5>AI Recommendations:</h5>
            <ul>
              <li>• Apply DAP fertilizer to increase phosphorus levels</li>
              <li>• Consider organic compost for long-term soil health</li>
              <li>• Rice and wheat are suitable for current soil conditions</li>
              <li>• Test again after 6 months</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoilTesting;