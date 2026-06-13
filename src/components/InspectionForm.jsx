import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  Camera, 
  Trash2, 
  FileText, 
  ShieldAlert, 
  Loader2,
  CheckCircle2,
  Building,
  HelpCircle
} from 'lucide-react';
import MapSelector from './MapSelector';

const InspectionForm = ({ onAddInspection, setActivePage }) => {
  const [formData, setFormData] = useState({
    buildingName: '',
    buildingType: 'Commercial',
    floors: '',
    constructionYear: '',
    inspectorName: 'Marcus Vance',
    lat: 40.7128,
    lng: -74.0060,
    address: '120 Broadway, New York, NY 10271'
  });

  const [images, setImages] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const fileInputRef = useRef(null);

  // Calculate building age dynamically
  const getBuildingAge = () => {
    if (!formData.constructionYear) return null;
    const year = parseInt(formData.constructionYear);
    if (isNaN(year) || year > 2026) return 'Invalid Year';
    return 2026 - year;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLocationChange = (lat, lng, address) => {
    setFormData(prev => ({
      ...prev,
      lat,
      lng,
      address
    }));
  };

  // Trigger file dialog
  const onDragOver = (e) => e.preventDefault();
  const onDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const handleFileSelect = (e) => {
    handleFiles(e.target.files);
  };

  const handleFiles = (fileList) => {
    setIsUploading(true);
    setUploadProgress(10);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          
          // Append files to local state
          const newImages = Array.from(fileList).map((file, idx) => ({
            id: `img-${Date.now()}-${idx}`,
            name: file.name,
            size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
            url: URL.createObjectURL(file),
            progress: 100
          }));
          setImages(prevImgs => [...prevImgs, ...newImages]);
          return 100;
        }
        return prev + 30;
      });
    }, 200);
  };

  // Mock camera snap action
  const triggerCameraSnap = () => {
    setCameraActive(true);
    setTimeout(() => {
      const mockCameraFacades = [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1570129476815-ba368ac77013?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80'
      ];
      const selectedImg = mockCameraFacades[Math.floor(Math.random() * mockCameraFacades.length)];
      
      setImages(prev => [
        ...prev,
        {
          id: `snap-${Date.now()}`,
          name: `camera_facade_${Date.now().toString().slice(-4)}.jpg`,
          size: '1.45 MB',
          url: selectedImg,
          progress: 100
        }
      ]);
      setCameraActive(false);
    }, 1500);
  };

  const deleteImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.buildingName || images.length === 0) {
      alert('Please fill out the building details and upload at least one image facade.');
      return;
    }

    setIsProcessingAI(true);

    // Simulate AI Scanner calculation
    setTimeout(() => {
      setIsProcessingAI(false);
      
      // Compute safety status dynamically based on construction year and floors
      const floorsNum = parseInt(formData.floors) || 5;
      const age = getBuildingAge() || 10;
      let status = 'Safe';
      let healthScore = 90 - Math.floor(age / 4);
      let riskScore = 10 + Math.floor(age / 4) + (floorsNum > 20 ? 10 : 0);

      // Randomly inject some defects
      const mockDefects = [
        {
          id: 'DEF-NEW-001',
          type: 'CRACK',
          severity: riskScore > 50 ? 'High' : 'Medium',
          confidence: 0.932,
          x: 45,
          y: 50,
          width: '3.5mm',
          depth: '20mm',
          description: 'A structural crack running vertically along the concrete column.'
        }
      ];

      if (riskScore > 40) {
        mockDefects.push({
          id: 'DEF-NEW-002',
          type: 'LEAKAGE',
          severity: 'High',
          confidence: 0.895,
          x: 60,
          y: 30,
          width: 'N/A',
          depth: 'N/A',
          description: 'Severe structural dampness and seepage with concrete mineral efflorescence.'
        });
        status = 'High-Risk';
      }

      if (riskScore > 65) {
        mockDefects.push({
          id: 'DEF-NEW-003',
          type: 'DEFORMATION',
          severity: 'Critical',
          confidence: 0.962,
          x: 25,
          y: 65,
          width: '85mm alignment deviation',
          depth: 'N/A',
          description: 'Critical buckling detected in basement load-bearing columns.'
        });
        status = 'Critical';
      }

      const generatedInspection = {
        id: `INS-2026-${Math.floor(100 + Math.random() * 900)}`,
        buildingName: formData.buildingName,
        buildingType: formData.buildingType,
        floors: parseInt(formData.floors) || 5,
        constructionYear: parseInt(formData.constructionYear) || 2010,
        inspectorName: formData.inspectorName,
        organization: 'Apex Civil Engineering',
        date: new Date().toISOString().split('T')[0],
        status,
        healthScore: Math.max(30, healthScore),
        riskScore: Math.min(95, riskScore),
        gps: { lat: formData.lat, lng: formData.lng },
        address: formData.address,
        weather: { temp: 22, humidity: 55, condition: 'Partly Cloudy' },
        imageUrl: images[0].url,
        defects: mockDefects
      };

      onAddInspection(generatedInspection);
      setActivePage('results');
    }, 2500);
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      
      {/* Form Submission Banner info */}
      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-sans">
        <div className="flex items-start space-x-2.5">
          <HelpCircle className="h-4.5 w-4.5 text-blue-500 flex-shrink-0 mt-0.5" />
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Fill the metadata form, choose coordinates, and drop pictures. The platform processes high-res facades using neural network models trained to detect concrete shear failure, reinforcement rust corrosion, and spalling.
          </p>
        </div>
      </div>

      <form onSubmit={handleFormSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Building Metadata Form */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-3">
              Building Specifications
            </h3>

            {/* Building Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Building Name *
              </label>
              <input
                type="text"
                name="buildingName"
                required
                value={formData.buildingName}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. Waterfront Plaza Block A"
              />
            </div>

            {/* Building Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Structure Type *
              </label>
              <select
                name="buildingType"
                value={formData.buildingType}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Commercial">Commercial (Office/Retail)</option>
                <option value="Residential">Residential (Apartment/Condo)</option>
                <option value="Industrial">Industrial (Warehouse/Factory)</option>
                <option value="Infrastructure">Infrastructure (Bridge/Tunnel/Dam)</option>
              </select>
            </div>

            {/* Floors and Construction Year */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  No. of Floors *
                </label>
                <input
                  type="number"
                  name="floors"
                  required
                  min="1"
                  value={formData.floors}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. 15"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Erected Year *
                </label>
                <input
                  type="number"
                  name="constructionYear"
                  required
                  min="1800"
                  max="2026"
                  value={formData.constructionYear}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. 2005"
                />
              </div>
            </div>

            {/* Building Age Calculator Badge */}
            {formData.constructionYear && (
              <div className="bg-slate-50 dark:bg-slate-850/80 p-3 rounded-lg border border-slate-150 dark:border-slate-750 flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Computed Structural Age:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {getBuildingAge()} {getBuildingAge() !== 'Invalid Year' ? 'Years Old' : ''}
                </span>
              </div>
            )}

            {/* Inspector Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Lead Field Inspector *
              </label>
              <input
                type="text"
                name="inspectorName"
                required
                value={formData.inspectorName}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Core scan submission trigger */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={isProcessingAI || images.length === 0}
              className={`w-full py-3 px-4 rounded-xl text-sm font-bold text-white shadow-md flex items-center justify-center space-x-2 transition-all ${
                isProcessingAI || images.length === 0
                  ? 'bg-slate-350 dark:bg-slate-700 cursor-not-allowed text-slate-500'
                  : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-500/20'
              }`}
            >
              {isProcessingAI ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>AI Structural Analysis Running...</span>
                </>
              ) : (
                <>
                  <Building className="h-5 w-5" />
                  <span>Process with AI Scanner ({images.length} images)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Side: Upload facade area, camera simulator & Location Pin Map */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Geolocation Coordinate selector and Leaflet Map */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700 pb-3">
              Geospatial Coordinates Selection
            </h3>
            <MapSelector 
              lat={formData.lat} 
              lng={formData.lng} 
              address={formData.address} 
              onLocationChange={handleLocationChange} 
            />
          </div>

          {/* Image Facade uploading modules */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Structural Facade Photography
              </h3>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={triggerCameraSnap}
                  disabled={cameraActive}
                  className="flex items-center space-x-1 text-[11px] font-bold px-3 py-1.5 rounded-lg border border-slate-255 dark:border-slate-700 text-slate-750 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>{cameraActive ? 'Snapping...' : 'Mock Camera Capture'}</span>
                </button>
              </div>
            </div>

            {/* Drag & drop container */}
            <div
              onDragOver={onDragOver}
              onDrop={onDrop}
              onClick={() => fileInputRef.current.click()}
              className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500/50 dark:hover:border-blue-400/50 rounded-xl p-8 text-center cursor-pointer transition-colors duration-250 bg-slate-50/50 dark:bg-slate-850/30 flex flex-col items-center justify-center space-y-2 group"
            >
              <input
                type="file"
                ref={fileInputRef}
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <UploadCloud className="h-10 w-10 text-slate-400 group-hover:text-blue-500 transition-colors" />
              <p className="text-sm font-semibold text-slate-750 dark:text-slate-200 font-sans">
                Drag & Drop Building Images Here
              </p>
              <p className="text-xs text-slate-400 font-sans">
                Supports High-Res JPG, PNG or WEBP. Max size 15MB.
              </p>
            </div>

            {/* Image uploading progress bar */}
            {isUploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-blue-600">Uploading building facades...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Uploaded Facades Previews */}
            {images.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Uploaded Facades Gallery ({images.length})
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((img) => (
                    <div 
                      key={img.id} 
                      className="group relative rounded-xl border border-slate-200 dark:border-slate-750 overflow-hidden shadow-sm bg-slate-50 dark:bg-slate-900 h-28 flex items-center justify-center"
                    >
                      <img
                        src={img.url}
                        alt="Preview"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {/* Trash action overlay */}
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                        <button
                          type="button"
                          onClick={() => deleteImage(img.id)}
                          className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {/* File spec footer overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-slate-950/70 p-1.5 text-[9px] text-white truncate text-center">
                        {img.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </form>
    </div>
  );
};

export default InspectionForm;
