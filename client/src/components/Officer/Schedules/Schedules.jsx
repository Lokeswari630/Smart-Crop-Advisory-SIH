import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, MapPin, Phone, Clock, Eye, Plus, ArrowLeft, CheckCircle, X, User, Award, AlertTriangle, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Badge } from "../../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs";
import { Input } from "../../../ui/Input";
import { Label } from "../../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select";
import "./Schedules.css";

export function Schedules({ 
  mockVisits = [], 
  mockFarmers = [], 
  onBackToDashboard = () => {}, 
  onUpdateVisitStatus = () => {} 
}) {
    const navigate=useNavigate();
  const [showNewVisitForm, setShowNewVisitForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Add loading state for better UX
  if (!mockVisits || !mockFarmers) {
    return (
      <div className="schedules-container">
        <div className="schedules-header">
          <Button variant="outline" onClick={()=>navigate("/officer/dashboard")} className="back-button">
            <ArrowLeft className="button-icon" />
            Back
          </Button>
        </div>
        <div className="loading-state">Loading schedules...</div>
      </div>
    );
  }

  const getVisitTypeIcon = (type) => {
    switch (type) {
      case "inspection": return <Eye className="w-4 h-4" />;
      case "training": return <Award className="w-4 h-4" />;
      case "consultation": return <User className="w-4 h-4" />;
      case "soil_test": return <BarChart3 className="w-4 h-4" />;
      case "pest_control": return <AlertTriangle className="w-4 h-4" />;
      default: return <CalendarDays className="w-4 h-4" />;
    }
  };

  const getVisitTypeColor = (type) => {
    switch (type) {
      case "inspection": return "bg-blue-100 text-blue-800";
      case "training": return "bg-green-100 text-green-800";
      case "consultation": return "bg-purple-100 text-purple-800";
      case "soil_test": return "bg-yellow-100 text-yellow-800";
      case "pest_control": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent": return "bg-red-100 text-red-800 border-red-200";
      case "high": return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in_progress": return "bg-blue-100 text-blue-800";
      case "scheduled": return "bg-yellow-100 text-yellow-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatVisitType = (type) => {
    return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const getTodaysVisits = () => {
    const today = new Date().toISOString().split('T')[0];
    return mockVisits.filter(visit => visit.scheduledDate === today && visit.status !== "cancelled");
  };

  const getUpcomingVisits = () => {
    const today = new Date().toISOString().split('T')[0];
    return mockVisits.filter(visit => visit.scheduledDate > today && visit.status === "scheduled");
  };

  const getVisitsByDate = (date) => {
    return mockVisits.filter(visit => visit.scheduledDate === date);
  };

  const handleScheduleVisit = () => {
    setShowNewVisitForm(true);
  };

  const handleNewVisitSubmit = () => {
    setShowNewVisitForm(false);
    // Handle form submission logic here
  };

  const renderTodaySchedule = () => (
    <Card className="schedule-card">
      <CardHeader className="schedule-card-header">
        <div className="schedule-header-content">
          <CardTitle className="schedule-title">
            <CalendarDays className="schedule-title-icon" />
            Today's Schedule
          </CardTitle>
          <Badge className="schedule-count-badge">
            {getTodaysVisits().length} visits
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="schedule-date">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
        
        {getTodaysVisits().length === 0 ? (
          <div className="empty-schedule">
            <CalendarDays className="empty-schedule-icon" />
            <p>No visits scheduled for today</p>
          </div>
        ) : (
          <div className="visits-list">
            {getTodaysVisits().map((visit) => (
              <div key={visit.id} className="visit-card">
                <div className="visit-header">
                  <div className="visit-info">
                    <div className="visit-type-badge">
                      {getVisitTypeIcon(visit.visitType)}
                      <span className="farmer-name">{visit.farmerName}</span>
                      <Badge className={`priority-badge ${getPriorityColor(visit.priority)}`}>
                        {visit.priority}
                      </Badge>
                    </div>
                    <p className="farmer-location">{visit.farmerLocation}</p>
                    <p className="visit-purpose">{visit.purpose}</p>
                  </div>
                  <div className="visit-status">
                    <Badge className={getStatusColor(visit.status)}>
                      {visit.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="visit-details">
                  <div className="visit-time-info">
                    <span className="time-detail">
                      <Clock className="detail-icon" />
                      {visit.scheduledTime}
                    </span>
                    <span className="duration">Duration: {visit.duration}h</span>
                  </div>
                  <span className="contact-info">
                    <Phone className="detail-icon" />
                    {visit.contactNumber}
                  </span>
                </div>
                
                <div className="visit-actions">
                  <Button size="sm" variant="outline" className="action-button">
                    <MapPin className="button-icon" />
                    Navigate
                  </Button>
                  <Button size="sm" variant="outline" className="action-button">
                    <Phone className="button-icon" />
                    Call
                  </Button>
                  {visit.status === "scheduled" && (
                    <Button 
                      size="sm" 
                      className="action-button primary"
                      onClick={() => onUpdateVisitStatus(visit.id, "in_progress")}
                    >
                      Start Visit
                    </Button>
                  )}
                  {visit.status === "in_progress" && (
                    <Button 
                      size="sm" 
                      className="action-button success"
                      onClick={() => onUpdateVisitStatus(visit.id, "completed")}
                    >
                      Complete
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );

  const renderUpcomingVisits = () => (
    <Card className="schedule-card">
      <CardHeader className="schedule-card-header">
        <div className="schedule-header-content">
          <CardTitle className="schedule-title">Upcoming Visits</CardTitle>
          <Badge className="upcoming-count-badge">
            {getUpcomingVisits().length} scheduled
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="visits-list">
          {getUpcomingVisits().map((visit) => (
            <div key={visit.id} className="visit-card">
              <div className="visit-header">
                <div>
                  <div className="visit-type-row">
                    <Badge className={`visit-type-badge ${getVisitTypeColor(visit.visitType)}`}>
                      {getVisitTypeIcon(visit.visitType)}
                      <span className="visit-type-text">{formatVisitType(visit.visitType)}</span>
                    </Badge>
                    <Badge className={`priority-badge ${getPriorityColor(visit.priority)}`}>
                      {visit.priority}
                    </Badge>
                  </div>
                  <h4 className="farmer-name">{visit.farmerName}</h4>
                  <p className="farmer-location">{visit.farmerLocation}</p>
                </div>
                <div className="visit-date-time">
                  <div>{new Date(visit.scheduledDate).toLocaleDateString()}</div>
                  <div>{visit.scheduledTime}</div>
                </div>
              </div>
              
              <p className="visit-purpose">{visit.purpose}</p>
              
              <div className="visit-actions">
                <Button size="sm" variant="outline" className="action-button">
                  <Eye className="button-icon" />
                  Details
                </Button>
                <Button size="sm" variant="outline" className="action-button">
                  Reschedule
                </Button>
                <Button size="sm" variant="outline" className="action-button danger">
                  Cancel
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderNewVisitForm = () => (
    <Card className="schedule-card">
      <CardHeader className="schedule-card-header">
        <div className="schedule-header-content">
          <CardTitle className="schedule-title">Schedule New Visit</CardTitle>
          <Button 
            size="sm" 
            className="new-visit-button"
            onClick={() => setShowNewVisitForm(!showNewVisitForm)}
          >
            <Plus className="button-icon" />
            New Visit
          </Button>
        </div>
      </CardHeader>
      {showNewVisitForm && (
        <CardContent>
          <div className="visit-form">
            <div className="form-grid">
              <div className="form-field">
                <Label htmlFor="farmer-select">Select Farmer</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose farmer" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockFarmers.map((farmer) => (
                      <SelectItem key={farmer.id} value={farmer.id}>
                        {farmer.name} - {farmer.location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="form-field">
                <Label htmlFor="visit-type">Visit Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select visit type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="inspection">Inspection</SelectItem>
                    <SelectItem value="training">Training</SelectItem>
                    <SelectItem value="consultation">Consultation</SelectItem>
                    <SelectItem value="soil_test">Soil Test</SelectItem>
                    <SelectItem value="pest_control">Pest Control</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="form-row">
                <div className="form-field">
                  <Label htmlFor="visit-date">Date</Label>
                  <Input type="date" id="visit-date" />
                </div>
                <div className="form-field">
                  <Label htmlFor="visit-time">Time</Label>
                  <Input type="time" id="visit-time" />
                </div>
              </div>
              
              <div className="form-field">
                <Label htmlFor="visit-duration">Duration (hours)</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0.5">30 minutes</SelectItem>
                    <SelectItem value="1">1 hour</SelectItem>
                    <SelectItem value="1.5">1.5 hours</SelectItem>
                    <SelectItem value="2">2 hours</SelectItem>
                    <SelectItem value="3">3 hours</SelectItem>
                    <SelectItem value="4">4 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="form-field">
                <Label htmlFor="visit-priority">Priority</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="form-field">
                <Label htmlFor="visit-purpose">Purpose</Label>
                <textarea 
                  id="visit-purpose"
                  className="purpose-textarea"
                  rows={3}
                  placeholder="Describe the purpose of this visit..."
                />
              </div>
              
              <div className="form-actions">
                <Button 
                  className="submit-button"
                  onClick={handleNewVisitSubmit}
                >
                  Schedule Visit
                </Button>
                <Button 
                  variant="outline" 
                  className="cancel-button"
                  onClick={() => setShowNewVisitForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );

  const renderQuickActions = () => (
    <Card className="schedule-card">
      <CardHeader className="schedule-card-header">
        <CardTitle className="schedule-title">Quick Schedule Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="quick-actions-grid">
          <Button 
            variant="outline" 
            className="quick-action-button"
            onClick={() => handleScheduleVisit("multiple")}
          >
            <User className="quick-action-icon" />
            <div className="quick-action-content">
              <div className="quick-action-title">Bulk Schedule</div>
              <div className="quick-action-description">Schedule multiple visits at once</div>
            </div>
          </Button>
          
          <Button 
            variant="outline" 
            className="quick-action-button"
          >
            <Award className="quick-action-icon" />
            <div className="quick-action-content">
              <div className="quick-action-title">Training Session</div>
              <div className="quick-action-description">Schedule group training workshop</div>
            </div>
          </Button>
          
          <Button 
            variant="outline" 
            className="quick-action-button"
          >
            <AlertTriangle className="quick-action-icon" />
            <div className="quick-action-content">
              <div className="quick-action-title">Emergency Visit</div>
              <div className="quick-action-description">Schedule urgent consultation</div>
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="schedules-container">
      <div className="schedules-header">
        <Button
          variant="outline" 
          onClick={()=>navigate("/officer/dashboard")}
          className="back-button"
        >
          <ArrowLeft className="button-icon" />
          Back
        </Button>
      </div>

      <Tabs defaultValue="today" className="schedules-tabs">
        <TabsList className="tabs-list">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="tab-content">
          {renderTodaySchedule()}
        </TabsContent>

        <TabsContent value="upcoming" className="tab-content">
          {renderUpcomingVisits()}
        </TabsContent>

        <TabsContent value="schedule" className="tab-content">
          <div className="schedule-tab-content">
            {renderNewVisitForm()}
            {renderQuickActions()}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Schedules;