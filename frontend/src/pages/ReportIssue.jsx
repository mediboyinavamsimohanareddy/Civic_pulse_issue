import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CitizenLayout } from '../layouts/CitizenLayout';
import { issueService } from '../services/issueService';
import { Sparkles, MapPin, Upload, AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

const LocationPicker = ({ position, setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  const customMarker = L.divIcon({
    className: 'custom-pin',
    html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0284c7" width="32" height="32" stroke="#ffffff" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3" fill="#ffffff"></circle></svg>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32]
  });

  return position ? <Marker position={position} icon={customMarker} /> : null;
};

export const ReportIssue = () => {
  const [file, setFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('POTHOLE');
  
  const [position, setPosition] = useState([17.4486, 78.3742]); // Default Hyderabad center
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setImagePreview(URL.createObjectURL(selected));
      setAiResult(null);
    }
  };

  const handleAnalyzeAI = async () => {
    if (!file && !imageUrl) {
      setError('Please upload an image or provide an image URL first.');
      return;
    }

    setAnalyzing(true);
    setError('');

    try {
      const formData = new FormData();
      if (file) {
        formData.append('file', file);
      }
      if (imageUrl) {
        formData.append('imageUrl', imageUrl);
      }
      formData.append('hint', title || category);

      const res = await issueService.analyzeImage(formData);
      if (res.imageUrl) {
        setImageUrl(res.imageUrl);
      }

      if (res.analysis) {
        setAiResult(res.analysis);
        if (res.analysis.category) {
          setCategory(res.analysis.category);
        }
        if (res.analysis.description && !description) {
          setDescription(res.analysis.description);
        }
        if (!title && res.analysis.category) {
          setTitle(`${res.analysis.category.replace('_', ' ')} Issue`);
        }
      }
    } catch (err) {
      setError('AI Analysis failed. You can manually enter the category and details.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleUseLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        () => {
          setError('Unable to retrieve your current location. Please tap on the map to set location.');
        }
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!imageUrl && !file) {
      setError('Please upload an image before submitting.');
      return;
    }

    setSubmitting(true);

    try {
      let finalUrl = imageUrl;

      // Upload file first if not already uploaded by AI analysis
      if (file && !finalUrl) {
        const formData = new FormData();
        formData.append('file', file);
        const uploadRes = await issueService.uploadImage(formData);
        finalUrl = uploadRes.imageUrl;
      }

      const issueData = {
        title,
        description,
        category,
        imageUrl: finalUrl || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80',
        latitude: position[0],
        longitude: position[1],
        severityScore: aiResult ? aiResult.severity : 65.0,
        aiConfidence: aiResult ? aiResult.confidence : 85,
        aiAnalysis: aiResult ? aiResult.reason : 'Submitted by citizen.'
      };

      const res = await issueService.createIssue(issueData);
      navigate(`/citizen/issues/${res.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <CitizenLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Report a Civic Issue</h1>
          <p className="text-sm text-slate-500 mt-1">Capture photos of potholes, garbage, or damaged infrastructure to notify administrators.</p>
        </div>

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-sm flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Image Upload & AI Analysis */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Upload className="w-5 h-5 text-sky-600" />
              <span>1. Issue Photograph & AI Detection</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Upload Photo</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center hover:border-sky-500 transition cursor-pointer relative bg-slate-50">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                  ) : (
                    <div className="py-8 space-y-2">
                      <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                      <p className="text-sm font-semibold text-slate-700">Click to upload photo</p>
                      <p className="text-xs text-slate-400">JPG, PNG, WEBP (Max 10MB)</p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAnalyzeAI}
                  disabled={analyzing || (!file && !imageUrl)}
                  className="mt-4 w-full py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow transition text-xs flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{analyzing ? 'Analyzing with Gemini Vision AI...' : 'Analyze Image with AI'}</span>
                </button>
              </div>

              {/* AI Output Panel */}
              <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center">
                    <Sparkles className="w-4 h-4 mr-1 text-sky-400" /> Gemini Vision AI Insights
                  </span>
                  {aiResult && <span className="text-xs px-2 py-0.5 bg-emerald-950 text-emerald-400 font-bold border border-emerald-800 rounded">{aiResult.confidence}% Confidence</span>}
                </div>

                {aiResult ? (
                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="text-slate-400 font-semibold">Suggested Category:</p>
                      <p className="text-base font-bold text-sky-300 mt-0.5">{aiResult.category}</p>
                    </div>

                    <div>
                      <p className="text-slate-400 font-semibold">Severity Estimate:</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className="bg-rose-500 h-full" style={{ width: `${aiResult.severity}%` }}></div>
                        </div>
                        <span className="font-bold text-rose-400">{aiResult.severity}/100</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-slate-400 font-semibold">Visual Assessment Reason:</p>
                      <p className="text-slate-300 italic mt-0.5">{aiResult.reason}</p>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center text-slate-500 text-xs">
                    Upload an image and click "Analyze Image with AI" to automatically estimate category and severity.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Details */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">2. Report Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Issue Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm font-medium focus:border-sky-500"
                >
                  <option value="POTHOLE">POTHOLE (Road Cavity / Damage)</option>
                  <option value="GARBAGE">GARBAGE (Waste Accumulation)</option>
                  <option value="WATER_LEAKAGE">WATER LEAKAGE (Pipeline Burst)</option>
                  <option value="STREETLIGHT">STREETLIGHT (Broken Pole Fixture)</option>
                  <option value="ROAD_DAMAGE">ROAD DAMAGE (Footpath / Divider)</option>
                  <option value="DRAINAGE">DRAINAGE (Blocked Drain / Manhole)</option>
                  <option value="OTHER">OTHER CIVIC ISSUE</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Deep Pothole on Main Road"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm font-medium focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Detailed Description</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue size, landmark, and potential risk to citizens..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm font-medium focus:border-sky-500"
              />
            </div>
          </div>

          {/* Section 3: Geospatial Location */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-sky-600" />
                <span>3. Location Selection</span>
              </h2>
              <button
                type="button"
                onClick={handleUseLocation}
                className="px-3 py-1.5 bg-sky-100 text-sky-800 text-xs font-bold rounded-lg hover:bg-sky-200 flex items-center space-x-1"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Use My Current Location</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">Tap anywhere on the interactive map to set the exact coordinates of the issue.</p>

            <div className="h-64 rounded-xl overflow-hidden border border-slate-200">
              <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <LocationPicker position={position} setPosition={setPosition} />
              </MapContainer>
            </div>

            <div className="text-xs text-slate-600 font-mono bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              Selected Coordinates: <span className="font-bold text-sky-700">Latitude: {position[0].toFixed(5)}, Longitude: {position[1].toFixed(5)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-sky-600 hover:bg-sky-500 text-white font-extrabold rounded-xl shadow-lg text-base transition disabled:opacity-50"
          >
            {submitting ? 'Submitting Report...' : 'Submit Civic Issue Report'}
          </button>
        </form>
      </div>
    </CitizenLayout>
  );
};
