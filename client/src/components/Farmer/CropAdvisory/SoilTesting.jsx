import React, { useRef, useState } from "react";
import { ArrowLeft, MapPin, AlertTriangle, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import emailjs from '@emailjs/browser';
import "./SoilTesting.css";

const SoilTesting = ({ userLocation }) => {
  const navigate = useNavigate();
  const reportInputRef = useRef(null);
  const emailFormRef = useRef(null);
  const [reportFile, setReportFile] = useState(null);
  const [resultText, setResultText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [soilData, setSoilData] = useState({
    ph: null,
    nitrogen: null,
    phosphorus: null,
    potassium: null,
    ec: null,
    organicCarbon: null,
    humidity: null
  });
  const [isDangerZone, setIsDangerZone] = useState(false);
  const [ticketSent, setTicketSent] = useState(false);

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

  const extractSoilValues = (text) => {
    const values = {};
    const patterns = {
      ph: /pH[:\s]+(\d+\.?\d*)/i,
      nitrogen: /nitrogen[:\s]+(\d+\.?\d*)\s*(?:mg\/kg|ppm|%)?/i,
      phosphorus: /phosphorus[:\s]+(\d+\.?\d*)\s*(?:mg\/kg|ppm|%)?/i,
      potassium: /potassium[:\s]+(\d+\.?\d*)\s*(?:mg\/kg|ppm|%)?/i,
      ec: /EC[:\s]+(\d+\.?\d*)\s*(?:dS\/m|ms\/cm)?/i,
      organicCarbon: /organic\s*carbon[:\s]+(\d+\.?\d*)\s*%?/i,
      humidity: /humidity[:\s]+(\d+\.?\d*)\s*%?/i
    };

    Object.entries(patterns).forEach(([key, pattern]) => {
      const match = text.match(pattern);
      if (match) values[key] = parseFloat(match[1]);
    });

    return values;
  };

  const checkDangerZone = (values) => {
    const dangers = [];
    if (values.ph) {
      if (values.ph < 4.5) dangers.push('Extreme Low pH - Poisonous for crops');
      else if (values.ph < 5.5) dangers.push('Low pH');
      else if (values.ph > 8.5) dangers.push('High pH');
    }
    if (values.nitrogen && values.nitrogen < 20) dangers.push('Nitrogen');
    if (values.phosphorus && values.phosphorus < 10) dangers.push('Phosphorus');
    if (values.potassium && values.potassium < 15) dangers.push('Potassium');
    if (values.ec && values.ec > 2) dangers.push('Salinity');
    if (values.organicCarbon && values.organicCarbon < 0.5) dangers.push('Organic Carbon');
    return dangers;
  };

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        // Extract the base64 part (remove data:image/png;base64, prefix)
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const checkFileSize = (file) => {
    // EmailJS has a 50KB limit for all variables combined
    // We'll allow max 30KB for attachment to leave room for other data
    const maxSizeInBytes = 30 * 1024; // 30KB
    return file.size <= maxSizeInBytes;
  };

  const handleRaiseTicket = async () => {
    try {
      const raw = localStorage.getItem('user');
      if (!raw) throw new Error('User not authenticated');
      const user = JSON.parse(raw);

      const dangers = checkDangerZone(soilData);
      const ticketData = {
        location: userLocation || user.location,
        soilData,
        dangers,
        message: `Urgent soil health issue detected at ${userLocation || user.location}. Immediate action required.`,
        farmerId: user.id,
        timestamp: new Date().toISOString()
      };

      // Send email using EmailJS
      let templateParams = {
        to_name: 'Agricultural Officer',
        from_name: user.name,
        from_email: user.email || 'farmer@example.com',
        farmer_name: user.name,
        farmer_mobile: user.mobile,
        farmer_location: userLocation || user.location,
        soil_ph: soilData.ph || 'Not detected',
        soil_nitrogen: soilData.nitrogen || 'Not detected',
        soil_phosphorus: soilData.phosphorus || 'Not detected',
        soil_potassium: soilData.potassium || 'Not detected',
        soil_ec: soilData.ec || 'Not detected',
        soil_organic_carbon: soilData.organicCarbon || 'Not detected',
        harmful_ingredients: dangers.join(', ') || 'None',
        urgency_level: soilData.ph < 4.5 ? 'CRITICAL - Poisonous Soil' : 'High Priority',
        message: `Soil analysis shows dangerous levels: ${dangers.join(', ')}. Immediate action required.`,
        timestamp: new Date().toLocaleString()
      };

      // Add file attachment only if it's within size limit
      if (reportFile && checkFileSize(reportFile)) {
        templateParams.attachment = await convertFileToBase64(reportFile);
        templateParams.attachment_name = reportFile.name;
        templateParams.file_note = 'Soil report file attached';
      } else if (reportFile) {
        // File is too large, include file info only
        templateParams.attachment_name = reportFile.name;
        templateParams.file_size = `${(reportFile.size / 1024).toFixed(2)} KB`;
        templateParams.file_note = 'File too large for email attachment. Please request file from farmer.';
      }

      console.log('Sending email with params:', templateParams);
      
      emailjs.send('service_y2xdkat', 'template_kowe0hm', templateParams, {
        publicKey: 'g1zuzDKI3giNO2ZmM',
      })
      .then(
        (response) => {
          console.log('SUCCESS!', response.status, response.text);
          alert('Ticket raised successfully! Officer has been notified via email.');
          setTicketSent(true);
        },
        (error) => {
          console.log('FAILED...', error);
          console.error('EmailJS Error Details:', {
            status: error.status,
            text: error.text,
            name: error.name,
            message: error.message
          });
          alert(`Failed to send email: ${error.text || error.message || 'Unknown error'}. Please check your EmailJS configuration.`);
        },
      );

      console.log('Ticket data to send:', ticketData);
    } catch (err) {
      console.error('Failed to raise ticket:', err);
      alert('Failed to raise ticket. Please try again.');
    }
  };

  const handleAnalyzeReport = async () => {
    setError("");
    setResultText("");
    setTicketSent(false);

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
      // Convert image to base64
      const reader = new FileReader();
      const imageData = await new Promise((resolve, reject) => {
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(reportFile);
      });

      const prompt = `Analyze this soil test report image and extract the following values: pH, Nitrogen (N), Phosphorus (P), Potassium (K), EC, Organic Carbon, Humidity. 

Return values in this exact format:
pH: [value]
Nitrogen: [value] mg/kg
Phosphorus: [value] mg/kg
Potassium: [value] mg/kg
EC: [value] dS/m
Organic Carbon: [value]%
Humidity: [value]%

Then provide fertilizer recommendations and crop suitability. If any values are in danger zones (pH<5.5 or >8.5, N<20, P<10, K<15, EC>2, Organic Carbon<0.5), clearly mark them as DANGER ZONE.`;

      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openRouterKey}`,
          "HTTP-Referer": window.location.origin,
          "X-Title": "Smart Crop Advisory",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [
            { role: "system", content: "You are a helpful agriculture assistant. Analyze soil test reports and provide farming recommendations." },
            { 
              role: "user", 
              content: [
                { type: "text", text: prompt },
                { type: "image_url", image_url: { url: imageData } }
              ]
            },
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
      const extracted = extractSoilValues(content);
      setSoilData(extracted);
      
      const dangers = checkDangerZone(extracted);
      setIsDangerZone(dangers.length > 0);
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
        
        {Object.values(soilData).some(v => v !== null) && (
          <div className="soil-analysis">
            <h3 className="section-title">Latest Soil Analysis</h3>
            
            <div className="soil-stats">
              {soilData.ph !== null && (
                <div className={`soil-stat ${soilData.ph < 4.5 ? 'critical' : soilData.ph < 5.5 || soilData.ph > 8.5 ? 'error' : 'success'}`}>
                  <p className="stat-value">{soilData.ph}</p>
                  <p className="stat-label">pH Level</p>
                  <span className="stat-badge">
                    {soilData.ph < 4.5 ? 'CRITICAL - Poisonous!' : 
                     soilData.ph < 5.5 || soilData.ph > 8.5 ? 'Danger' : 'Good'}
                  </span>
                </div>
              )}
              
              {soilData.nitrogen !== null && (
                <div className={`soil-stat ${soilData.nitrogen < 20 ? 'warning' : 'success'}`}>
                  <p className="stat-value">{soilData.nitrogen} mg/kg</p>
                  <p className="stat-label">Nitrogen</p>
                  <span className="stat-badge">{soilData.nitrogen < 20 ? 'Low' : 'Good'}</span>
                </div>
              )}
              
              {soilData.phosphorus !== null && (
                <div className={`soil-stat ${soilData.phosphorus < 10 ? 'error' : 'success'}`}>
                  <p className="stat-value">{soilData.phosphorus} mg/kg</p>
                  <p className="stat-label">Phosphorus</p>
                  <span className="stat-badge">{soilData.phosphorus < 10 ? 'Danger' : 'Good'}</span>
                </div>
              )}
              
              {soilData.potassium !== null && (
                <div className={`soil-stat ${soilData.potassium < 15 ? 'warning' : 'success'}`}>
                  <p className="stat-value">{soilData.potassium} mg/kg</p>
                  <p className="stat-label">Potassium</p>
                  <span className="stat-badge">{soilData.potassium < 15 ? 'Low' : 'Good'}</span>
                </div>
              )}
              
              {soilData.ec !== null && (
                <div className={`soil-stat ${soilData.ec > 2 ? 'error' : 'success'}`}>
                  <p className="stat-value">{soilData.ec} dS/m</p>
                  <p className="stat-label">EC (Salinity)</p>
                  <span className="stat-badge">{soilData.ec > 2 ? 'High' : 'Good'}</span>
                </div>
              )}
              
              {soilData.organicCarbon !== null && (
                <div className={`soil-stat ${soilData.organicCarbon < 0.5 ? 'warning' : 'success'}`}>
                  <p className="stat-value">{soilData.organicCarbon}%</p>
                  <p className="stat-label">Organic Carbon</p>
                  <span className="stat-badge">{soilData.organicCarbon < 0.5 ? 'Low' : 'Good'}</span>
                </div>
              )}
            </div>
            
            {isDangerZone && !ticketSent && (
              <div className={`danger-alert ${soilData.ph < 4.5 ? 'critical-alert' : ''}`}>
                <AlertTriangle className="danger-icon" />
                <div className="danger-content">
                  <h4>{soilData.ph < 4.5 ? 'CRITICAL - Soil is Poisonous!' : 'Danger Zone Detected!'}</h4>
                  <p>
                    {soilData.ph < 4.5 
                      ? 'Soil pH is extremely low (<4.5) making it poisonous for most crops. Immediate remediation required before any planting.'
                      : 'Some soil parameters are at critical levels. Immediate action recommended.'}
                  </p>
                  <button className="danger-btn" onClick={handleRaiseTicket}>
                    <Send className="btn-icon" />
                    Raise Emergency Ticket
                  </button>
                </div>
              </div>
            )}
            
            {ticketSent && (
              <div className="success-alert">
                <h4>Ticket Raised Successfully!</h4>
                <p>Officer has been notified and will contact you soon.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SoilTesting;