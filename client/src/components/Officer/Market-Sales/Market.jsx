import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Market.css';

const Market = () => {
    const navigate=useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [tabValue, setTabValue] = useState("requests");
  const soilReportInputRef = useRef(null);
  const [soilReportFile, setSoilReportFile] = useState(null);
  const [soilAiText, setSoilAiText] = useState("");
  const [soilAiLoading, setSoilAiLoading] = useState(false);

  const [soilAiError, setSoilAiError] = useState("");

  const openRouterKey = process.env.REACT_APP_OPENROUTER_API_KEY || "";

  const [mockCropRequests, setMockCropRequests] = useState([
    {
      id: "CR001",
      cropType: "Organic Wheat",
      status: "pending",
      farmerName: "Raj Kumar",
      farmerLocation: "Punjab",
      quantity: 150,
      pricePerQuintal: 2100,
      totalAmount: 315000,
      cropQuality: "Grade A",
      farmerRating: 4.7,
      requestDate: "2023-10-15"
    },
    {
      id: "CR002",
      cropType: "Basmati Rice",
      status: "approved",
      farmerName: "Priya Singh",
      farmerLocation: "Haryana",
      quantity: 200,
      pricePerQuintal: 3500,
      totalAmount: 700000,
      cropQuality: "Premium",
      farmerRating: 4.9,
      requestDate: "2023-10-12"
    },
    {
      id: "CR003",
      cropType: "Cotton",
      status: "rejected",
      farmerName: "Vikram Patel",
      farmerLocation: "Gujarat",
      quantity: 80,
      pricePerQuintal: 5800,
      totalAmount: 464000,
      cropQuality: "Grade B",
      farmerRating: 4.2,
      requestDate: "2023-10-10"
    }
  ]);

  const [mockFarmers, setMockFarmers] = useState([
    {
      id: "F001",
      name: "Raj Kumar",
      location: "Punjab",
      rating: 4.7,
      lastActivity: "2 days ago",
      landSize: 12,
      experience: 8,
      totalSales: "₹12.5L",
      crops: ["Wheat", "Rice", "Mustard"]
    },
    {
      id: "F002",
      name: "Priya Singh",
      location: "Haryana",
      rating: 4.9,
      lastActivity: "1 day ago",
      landSize: 18,
      experience: 12,
      totalSales: "₹21.8L",
      crops: ["Rice", "Sugarcane", "Vegetables"]
    },
    {
      id: "F003",
      name: "Vikram Patel",
      location: "Gujarat",
      rating: 4.2,
      lastActivity: "5 days ago",
      landSize: 25,
      experience: 15,
      totalSales: "₹18.3L",
      crops: ["Cotton", "Groundnut", "Wheat"]
    }
  ]);

  const handleApproveRequest = (id) => {
    setMockCropRequests(requests => 
      requests.map(request => 
        request.id === id ? {...request, status: "approved"} : request
      )
    );
  };

  const handleRejectRequest = (id) => {
    setMockCropRequests(requests => 
      requests.map(request => 
        request.id === id ? {...request, status: "rejected"} : request
      )
    );
  };

  const handlePickSoilReport = () => {
    if (soilReportInputRef.current) soilReportInputRef.current.click();
  };

  const handleSoilReportChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSoilReportFile(file);
    setSoilAiText("");
    setSoilAiError("");
  };

  const handleAnalyzeSoilReport = async () => {
    setSoilAiError("");
    setSoilAiText("");

    if (!soilReportFile) {
      setSoilAiError("Please upload a soil report first.");
      return;
    }

    if (!openRouterKey) {
      setSoilAiError(
        "OpenRouter API key not found. Set REACT_APP_OPENROUTER_API_KEY and restart the dev server."
      );
      return;
    }

    setSoilAiLoading(true);
    try {
      const prompt = `An agriculture officer received a soil test report file named '${soilReportFile.name}'.\n\nNote: You cannot view the contents of the file here.\nProvide: (1) the key values to check in soil reports (pH, NPK, EC, organic carbon, micronutrients) (2) likely interpretations (3) practical fertilizer/soil amendment recommendations (4) crop suitability guidance (5) a short checklist of follow-up questions. Keep it concise.`;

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
      setSoilAiText(content);
    } catch (e) {
      setSoilAiError(e?.message || "Failed to analyze soil report.");
    } finally {
      setSoilAiLoading(false);
    }
  };

  const ArrowLeft = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
    </svg>
  );

  const Eye = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>
    </svg>
  );

  const CheckCircle = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>
    </svg>
  );

  const X = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );

  const MapPin = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );

  const Button = ({ children, type = "button", variant = "default", size = "default", className = "", onClick, ...props }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";
    const variantClasses = {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      outline: "border border-input hover:bg-accent hover:text-accent-foreground",
    };
    const sizeClasses = {
      default: "h-10 py-2 px-4",
      sm: "h-9 px-3 rounded-md",
    };

    return (
      <button 
        type={type}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };

  const Tabs = ({ value, setValue, children, className }) => {
    const childrenWithProps = React.Children.map(children, child => {
      if (React.isValidElement(child)) {
        return React.cloneElement(child, {
          activeValue: value,
          setValue: setValue,
        });
      }
      return child;
    });

    return <div className={className}>{childrenWithProps}</div>;
  };

  const TabsList = ({ children, className, activeValue, setValue }) => {
    const childrenWithProps = React.Children.map(children, child => {
      if (React.isValidElement(child)) {
        return React.cloneElement(child, { activeValue, setValue });
      }
      return child;
    });
    return <div className={className}>{childrenWithProps}</div>;
  };

  const TabsTrigger = ({ value, children, activeValue, setValue }) => {
    const isActive = activeValue === value;
    
    return (
      <button
        className={`tab-trigger ${isActive ? 'tab-trigger-active' : ''}`}
        onClick={() => {
          if (typeof setValue === 'function') {
            setValue(value);
          }
        }}
      >
        {children}
      </button>
    );
  };

  const TabsContent = ({ value, children, activeValue, className }) => {
    if (value !== activeValue) return null;
    
    return <div className={className}>{children}</div>;
  };

  const Card = ({ children, className }) => {
    return <div className={`card ${className}`}>{children}</div>;
  };

  const CardHeader = ({ children, className }) => {
    return <div className={`card-header ${className}`}>{children}</div>;
  };

  const CardTitle = ({ children, className }) => {
    return <h3 className={`card-title ${className}`}>{children}</h3>;
  };

  const CardContent = ({ children, className }) => {
    return <div className={`card-content ${className}`}>{children}</div>;
  };

  const Badge = ({ children, variant = "default", className }) => {
    const baseClasses = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
    const variantClasses = {
      default: "border-transparent bg-primary text-primary-foreground",
      secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
    };
    
    return (
      <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
        {children}
      </div>
    );
  };

  return (
    <div className="p-4 space-y-4 pb-20 market-container">
      {/* Back Button */}
      <div className="sticky top-0 bg-gradient-to-br from-green-50 via-yellow-50 to-green-100 z-10 pb-4">
        <Button 
          variant="outline" 
          onClick={() => navigate("/officer/dashboard")}
          className="mb-4 h-9 min-h-[36px] w-fit px-3 flex items-center gap-2 border-agri-primary text-agri-primary hover:bg-green-50 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <ArrowLeft />
          Back
        </Button>
      </div>

      <Tabs value={tabValue} setValue={setTabValue} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="requests">Crop Requests</TabsTrigger>
          <TabsTrigger value="farmers">Farmer Profiles</TabsTrigger>
          <TabsTrigger value="soil">Soil Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-4 mt-4">
          {mockCropRequests.map((request) => (
            <Card key={request.id} className="agri-card-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-agri-primary">{request.cropType}</h3>
                    <p className="text-sm text-gray-600">Request #{request.id}</p>
                  </div>
                  <Badge 
                    className={
                      request.status === "approved" ? "bg-green-100 text-green-800" :
                      request.status === "rejected" ? "bg-red-100 text-red-800" :
                      "bg-orange-100 text-orange-800"
                    }
                  >
                    {request.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600">Farmer</p>
                    <p className="font-medium text-sm">{request.farmerName}</p>
                    <p className="text-xs text-gray-600">{request.farmerLocation}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Quantity & Price</p>
                    <p className="font-medium text-sm">{request.quantity} quintals</p>
                    <p className="text-xs text-gray-600">₹{request.pricePerQuintal}/quintal</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600">Total Amount</p>
                    <p className="font-medium text-lg text-agri-primary">₹{request.totalAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Quality & Rating</p>
                    <p className="font-medium text-sm">{request.cropQuality}</p>
                    <p className="text-xs text-gray-600">⭐ {request.farmerRating} farmer rating</p>
                  </div>
                </div>
                
                <div className="text-xs text-gray-600 mb-4">
                  Request Date: {new Date(request.requestDate).toLocaleDateString()}
                </div>
                
                {request.status === "pending" && (
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="flex-1"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View Details
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      onClick={() => handleApproveRequest(request.id)}
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Approve
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 text-red-600 hover:text-red-700 border-red-200"
                      onClick={() => handleRejectRequest(request.id)}
                    >
                      <X className="w-3 h-3 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="farmers" className="space-y-4 mt-4">
          {mockFarmers.map((farmer) => (
            <Card key={farmer.id} className="agri-card-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-agri-primary">{farmer.name}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <MapPin />
                      {farmer.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium">⭐ {farmer.rating}</span>
                    </div>
                    <p className="text-xs text-gray-600">{farmer.lastActivity}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600">Land Size</p>
                    <p className="font-medium text-sm">{farmer.landSize} acres</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Experience</p>
                    <p className="font-medium text-sm">{farmer.experience} years</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Total Sales</p>
                    <p className="font-medium text-sm">{farmer.totalSales}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="text-xs text-gray-600 mb-1">Crops Grown</p>
                  <div className="flex flex-wrap gap-1">
                    {farmer.crops.map((crop, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {crop}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="w-3 h-3 mr-1" />
                    View Profile
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    Contact
                  </Button>
                  <Button size="sm" className="flex-1 bg-agri-primary">
                    Schedule Visit
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="soil" className="space-y-4 mt-4">
          <Card className="agri-card-shadow">
            <CardHeader>
              <CardTitle className="text-agri-primary">Upload Soil Report (PDF/Image) & Analyze</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <input
                ref={soilReportInputRef}
                type="file"
                accept="application/pdf,image/*"
                style={{ display: "none" }}
                onChange={handleSoilReportChange}
              />

              <Button
                type="button"
                size="sm"
                variant="outline"
                className="w-full"
                onClick={handlePickSoilReport}
              >
                {soilReportFile ? `Selected: ${soilReportFile.name}` : "Upload Soil Report"}
              </Button>

              <Button
                type="button"
                size="sm"
                className="w-full bg-agri-primary"
                onClick={handleAnalyzeSoilReport}
                disabled={!soilReportFile || soilAiLoading}
              >
                {soilAiLoading ? "Analyzing..." : "Analyze Soil Report"}
              </Button>

              {soilAiError && (
                <div className="p-3 border rounded-lg" style={{ borderColor: "#fecaca", background: "#fef2f2" }}>
                  <div className="text-sm" style={{ color: "#991b1b" }}>{soilAiError}</div>
                </div>
              )}

              {soilAiText && (
                <div className="p-3 border rounded-lg" style={{ background: "#f0fdf4" }}>
                  <div className="text-sm text-gray-600" style={{ whiteSpace: "pre-wrap" }}>{soilAiText}</div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="agri-card-shadow">
            <CardHeader>
              <CardTitle className="text-agri-primary">Recent Soil Test Reports</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-sm">Field Analysis - Raj Kumar</h4>
                    <p className="text-xs text-gray-600">Submitted 2 days ago</p>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="text-center p-2 bg-green-50 rounded">
                    <p className="text-lg font-bold text-green-600">7.2</p>
                    <p className="text-xs text-gray-600">pH</p>
                  </div>
                  <div className="text-center p-2 bg-yellow-50 rounded">
                    <p className="text-lg font-bold text-yellow-600">Med</p>
                    <p className="text-xs text-gray-600">N</p>
                  </div>
                  <div className="text-center p-2 bg-red-50 rounded">
                    <p className="text-lg font-bold text-red-600">Low</p>
                    <p className="text-xs text-gray-600">P</p>
                  </div>
                </div>
                
                <Button size="sm" className="w-full bg-agri-primary">
                  Generate Recommendation
                </Button>
              </div>
              
              <div className="p-3 border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-sm">Soil Health Check - Priya Singh</h4>
                    <p className="text-xs text-gray-600">Completed 1 week ago</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Approved</Badge>
                </div>
                
                <div className="text-sm text-gray-600 mb-2">
                  Recommendation: Apply DAP fertilizer for phosphorus deficiency. Suitable for wheat cultivation.
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  View Full Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Market;