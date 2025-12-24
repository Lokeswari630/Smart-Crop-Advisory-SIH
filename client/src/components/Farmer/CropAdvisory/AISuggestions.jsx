import React, { useState } from "react";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./AISuggestions.css";

const AISuggestions = ({ userLocation, onBack }) => {
  const navigate = useNavigate();
  const [season, setSeason] = useState("");
  const [recommendationsText, setRecommendationsText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const openRouterKey = process.env.REACT_APP_OPENROUTER_API_KEY || "";

  const handleGetRecommendations = async () => {
    setError("");
    setRecommendationsText("");

    if (!season) {
      setError("Please select a season first.");
      return;
    }

    if (!openRouterKey) {
      setError("OpenRouter API key not found. Set REACT_APP_OPENROUTER_API_KEY (or VITE_OPENROUTER_API_KEY) and restart the dev server.");
      return;
    }

    setIsLoading(true);
    try {
      const prompt = `You are an agronomist assistant. Provide crop recommendations for a farmer in ${userLocation} for the season '${season}'.\n\nReturn: (1) Top 3 recommended crops (2) brief reason (3) expected sowing/planting window (4) basic fertilizer guidance (5) disease/pest watchouts. Keep it concise.`;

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
      setRecommendationsText(content);
    } catch (e) {
      setError(e?.message || "Failed to fetch recommendations.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatRecommendations = (text) => {
    // Split by lines and format each section
    const lines = text.split('\n').filter(line => line.trim());
    const formatted = [];
    
    lines.forEach((line, index) => {
      // Check if it's a numbered list item
      if (line.match(/^\d+\./)) {
        formatted.push(
          <div key={index} className="recommendation-item">
            <div className="recommendation-number">{line.split('.')[0]}.</div>
            <div className="recommendation-content">{line.substring(line.indexOf('.') + 1).trim()}</div>
          </div>
        );
      }
      // Check if it's a bullet point
      else if (line.match(/^[-•*]/)) {
        formatted.push(
          <div key={index} className="bullet-item">
            <span className="bullet">•</span>
            <span>{line.substring(1).trim()}</span>
          </div>
        );
      }
      // Regular text line
      else if (line.trim()) {
        formatted.push(
          <div key={index} className="text-line">
            {line.trim()}
          </div>
        );
      }
    });
    
    return formatted;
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
        <h2 className="service-title">AI Crop Suggestions</h2>
      </div>

      <div className="service-card">
        <div className="form-group">
          <label htmlFor="season">Select Season</label>
          <select 
            id="season" 
            className="form-select"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
          >
            <option value="">Choose season</option>
            <option value="kharif">Kharif (Monsoon)</option>
            <option value="rabi">Rabi (Winter)</option>
            <option value="summer">Summer</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input 
            id="location" 
            type="text" 
            className="form-input"
            placeholder="Enter your location" 
            value={userLocation} 
            readOnly
          />
        </div>
        
        <button
          className="primary-btn full-width"
          onClick={handleGetRecommendations}
          disabled={isLoading}
        >
          <TrendingUp className="btn-icon" />
          {isLoading ? "Getting Recommendations..." : "Get AI Recommendations"}
        </button>

        {error && (
          <div className="recommendations-section">
            <h3 className="section-title">Error</h3>
            <div className="recommendation-card error">
              <p className="recommendation-desc">{error}</p>
            </div>
          </div>
        )}
        
        {recommendationsText && (
          <div className="recommendations-section">
            <h3 className="section-title">AI Recommendations</h3>
            <div className="recommendation-card success">
              <div className="recommendations-content">
                {formatRecommendations(recommendationsText)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AISuggestions;