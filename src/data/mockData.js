// Mock data for "Structural Defect Detection from Images" web application

export const defectTypes = {
  CRACK: {
    name: 'Crack Detection',
    description: 'Fissures in concrete or masonry elements indicating tension, shear, or structural settlement.',
    actions: {
      low: 'Monitor during routine annual inspections. Apply concrete sealant if hairline crack expands.',
      medium: 'Inject epoxy resin. Measure width propagation using a crack comparator card monthly.',
      high: 'Conduct immediate structural integrity review. Apply carbon fiber reinforced polymer (CFRP) wrapping.',
      critical: 'Evacuate affected zones. Install temporary shoring/prop systems. Immediate engineering redesign.'
    }
  },
  CORROSION: {
    name: 'Corrosion Detection',
    description: 'Rust and degradation of structural steel reinforcement or exposed iron girders, leading to loss of cross-section.',
    actions: {
      low: 'Wire brush surface corrosion. Apply anti-corrosive primer and protective coating.',
      medium: 'Scrape corrosion scale. Measure steel thickness loss. Apply zinc-rich sacrificial anodes.',
      high: 'Expose steel reinforcement. Perform cathodic protection mapping. Re-weld reinforcement plates where section loss > 15%.',
      critical: 'Close structural span. Replace structural steel members or execute major section restoration.'
    }
  },
  DAMAGE: {
    name: 'Surface Damage Detection',
    description: 'Scaling, abrasion, delamination, or honeycomb cavities in concrete surfaces exposing aggregate.',
    actions: {
      low: 'Clean surface dust. Apply hydrophobic impregnation sealer.',
      medium: 'Patch honeycomb defects using high-strength non-shrink cementitious grout.',
      high: 'Chipping of compromised surface concrete. Replace with micro-concrete containing silica fume.',
      critical: 'Slab/column face replacement. Check for depth of carbonation front.'
    }
  },
  SPALLING: {
    name: 'Spalling Detection',
    description: 'Breaking off of concrete fragments due to internal pressure (rusting rebar expansion or freeze-thaw cycles).',
    actions: {
      low: 'Patch small spalls with polymer-modified cementitious repair mortar.',
      medium: 'Expose rust-affected rebar, apply rust converter, and patch with structural mortar.',
      high: 'Remove all unsound concrete. Reinforce existing steel cage. Cast new concrete collar or jacket.',
      critical: 'Shoring setup. Structural emergency jacket installation. Full structural load recalculation.'
    }
  },
  LEAKAGE: {
    name: 'Water Leakage Detection',
    description: 'Active water seepage, dampness, efflorescence, or mold indicating waterproofing failure.',
    actions: {
      low: 'Clean efflorescence salt deposits. Apply crystalline waterproofing slurry.',
      medium: 'Inject polyurethane waterproofing grout into joints/cracks to seal active water leaks.',
      high: 'Re-excavate external perimeter or install internal negative-side waterproofing drainage membrane.',
      critical: 'Perform emergency pump installation. Inspect structural joints for washout and voiding.'
    }
  },
  DEFORMATION: {
    name: 'Structural Deformation Detection',
    description: 'Sagging slabs, leaning columns, buckling beams, or joint displacements exceeding structural deflection limits.',
    actions: {
      low: 'Install survey markers/targets to monitor tilt/deflection using total station equipment.',
      medium: 'Perform 3D laser scan to assess deviation limits. Restrict live load allowances on the structure.',
      high: 'Install permanent structural steel brace framing or post-tensioned external cables.',
      critical: 'Condemn building occupancy. Perform emergency demolition or structural lifting and leveling.'
    }
  }
};

export const mockInspections = [
  {
    id: 'INS-2026-001',
    buildingName: 'Metropolitan Office Tower',
    buildingType: 'Commercial',
    floors: 42,
    constructionYear: 2008,
    inspectorName: 'Dr. Sarah Jenkins',
    organization: 'Apex Civil Engineering',
    date: '2026-06-12',
    status: 'High-Risk',
    healthScore: 72,
    riskScore: 68,
    gps: { lat: 40.7128, lng: -74.0060 },
    address: '120 Broadway, New York, NY 10271',
    weather: { temp: 24, humidity: 62, condition: 'Partly Cloudy' },
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    defects: [
      {
        id: 'DEF-001',
        type: 'CRACK',
        severity: 'High',
        confidence: 0.945,
        x: 35, // percentage coordinate on image
        y: 45,
        width: '4.8mm',
        depth: '35mm',
        description: 'Diagonal shear crack propagating on Level 3 structural shear wall.'
      },
      {
        id: 'DEF-002',
        type: 'LEAKAGE',
        severity: 'Medium',
        confidence: 0.887,
        x: 65,
        y: 20,
        width: 'N/A',
        depth: 'N/A',
        description: 'Active groundwater infiltration along cold joint in Sublevel 1 retaining wall.'
      },
      {
        id: 'DEF-003',
        type: 'SPALLING',
        severity: 'High',
        confidence: 0.921,
        x: 50,
        y: 75,
        width: '320mm',
        depth: '45mm',
        description: 'Spalling on column C4 (Level 2) with exposed, oxidized longitudinal reinforcement.'
      }
    ]
  },
  {
    id: 'INS-2026-002',
    buildingName: 'Grand View Residential Complex (Block B)',
    buildingType: 'Residential',
    floors: 12,
    constructionYear: 1995,
    inspectorName: 'Marcus Vance',
    organization: 'Municipal Housing Authority',
    date: '2026-06-10',
    status: 'Critical',
    healthScore: 54,
    riskScore: 88,
    gps: { lat: 40.7250, lng: -73.9980 },
    address: '68 East 4th St, New York, NY 10003',
    weather: { temp: 18, humidity: 82, condition: 'Rainy' },
    imageUrl: 'https://images.unsplash.com/photo-1570129476815-ba368ac77013?auto=format&fit=crop&w=800&q=80',
    defects: [
      {
        id: 'DEF-004',
        type: 'DEFORMATION',
        severity: 'Critical',
        confidence: 0.978,
        x: 40,
        y: 30,
        width: '120mm deviation',
        depth: 'N/A',
        description: 'Differential settlement causing 1.8-degree tilt in the foundation support column B2.'
      },
      {
        id: 'DEF-005',
        type: 'SPALLING',
        severity: 'High',
        confidence: 0.912,
        x: 75,
        y: 60,
        width: '450mm',
        depth: '60mm',
        description: 'Severe concrete spalling on cantilevered balcony slab underside. Risk of falling debris.'
      },
      {
        id: 'DEF-006',
        type: 'CORROSION',
        severity: 'High',
        confidence: 0.934,
        x: 78,
        y: 61,
        width: 'N/A',
        depth: '18% thickness loss',
        description: 'Heavy corrosion and swelling of rebar inside balcony cantilever slab.'
      }
    ]
  },
  {
    id: 'INS-2026-003',
    buildingName: 'East River Bridge Pedestrian Ramp',
    buildingType: 'Infrastructure',
    floors: 2,
    constructionYear: 1972,
    inspectorName: 'Dr. Sarah Jenkins',
    organization: 'Apex Civil Engineering',
    date: '2026-06-08',
    status: 'Safe',
    healthScore: 89,
    riskScore: 18,
    gps: { lat: 40.7080, lng: -73.9995 },
    address: 'East River Promenade, New York, NY 10002',
    weather: { temp: 21, humidity: 45, condition: 'Sunny' },
    imageUrl: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=800&q=80',
    defects: [
      {
        id: 'DEF-007',
        type: 'DAMAGE',
        severity: 'Low',
        confidence: 0.852,
        x: 20,
        y: 40,
        width: 'N/A',
        depth: '5mm',
        description: 'Minor superficial abrasion and map cracking on the concrete pedestrian walkway surface.'
      },
      {
        id: 'DEF-008',
        type: 'LEAKAGE',
        severity: 'Low',
        confidence: 0.812,
        x: 85,
        y: 50,
        width: 'N/A',
        depth: 'N/A',
        description: 'Efflorescence and calcification traces near joints, no active dripping observed.'
      }
    ]
  },
  {
    id: 'INS-2026-004',
    buildingName: 'North Industrial Logistics Hub',
    buildingType: 'Industrial',
    floors: 3,
    constructionYear: 2018,
    inspectorName: 'David Chen',
    organization: 'SafeStructure Inspections',
    date: '2026-06-05',
    status: 'Moderate-Risk',
    healthScore: 81,
    riskScore: 42,
    gps: { lat: 40.7484, lng: -73.9857 },
    address: '350 Fifth Ave, New York, NY 10118',
    weather: { temp: 26, humidity: 50, condition: 'Clear' },
    imageUrl: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80',
    defects: [
      {
        id: 'DEF-009',
        type: 'CRACK',
        severity: 'Medium',
        confidence: 0.903,
        x: 30,
        y: 60,
        width: '2.1mm',
        depth: '15mm',
        description: 'Horizontal shrinkage crack running along the concrete block masonry fire wall.'
      },
      {
        id: 'DEF-010',
        type: 'CORROSION',
        severity: 'Medium',
        confidence: 0.874,
        x: 70,
        y: 40,
        width: 'N/A',
        depth: '5% section loss',
        description: 'Corrosion spotting on the structural steel roof truss connection gusset plates.'
      }
    ]
  }
];

export const mockNearbyStructures = [
  { id: 'NEAR-001', name: 'Federal Building (West Block)', lat: 40.7135, lng: -74.0070, healthScore: 92, risk: 'Safe' },
  { id: 'NEAR-002', name: 'Broadway Subway Tunnel Segment', lat: 40.7125, lng: -74.0050, healthScore: 65, risk: 'High-Risk' },
  { id: 'NEAR-003', name: 'Pine Street Parking Garage', lat: 40.7118, lng: -74.0065, healthScore: 78, risk: 'Moderate-Risk' },
  { id: 'NEAR-004', name: 'City Hall Annex', lat: 40.7132, lng: -74.0052, healthScore: 95, risk: 'Safe' }
];

export const mockTrendData = [
  { month: 'Jan', inspections: 12, defects: 24, highRisk: 2 },
  { month: 'Feb', inspections: 18, defects: 35, highRisk: 3 },
  { month: 'Mar', inspections: 24, defects: 58, highRisk: 6 },
  { month: 'Apr', inspections: 20, defects: 41, highRisk: 4 },
  { month: 'May', inspections: 32, defects: 72, highRisk: 8 },
  { month: 'Jun', inspections: 28, defects: 63, highRisk: 7 }
];

export const mockNotifications = [
  {
    id: 'NOT-001',
    type: 'alert',
    title: 'CRITICAL DEFECT DETECTED',
    message: 'A Critical Deformation (Foundation Settlement) has been flagged at Grand View Residential Block B.',
    time: '2 hours ago',
    read: false,
    severity: 'critical'
  },
  {
    id: 'NOT-002',
    type: 'reminder',
    title: 'Upcoming Inspection',
    message: 'Re-inspection of Metropolitan Office Tower structural columns is scheduled for June 20th.',
    time: '5 hours ago',
    read: false,
    severity: 'info'
  },
  {
    id: 'NOT-003',
    type: 'analysis',
    title: 'AI Analysis Completed',
    message: 'AI Structural Scanner successfully analyzed 3 uploaded images for East River Bridge.',
    time: '1 day ago',
    read: true,
    severity: 'success'
  },
  {
    id: 'NOT-004',
    type: 'alert',
    title: 'High-Risk Warning',
    message: 'Metropolitan Office Tower shows severe column spalling with exposed reinforcements.',
    time: '1 day ago',
    read: true,
    severity: 'high'
  }
];

export const inspectorProfile = {
  name: 'Marcus Vance',
  title: 'Lead Structural Inspector',
  license: 'PE-987254-NY',
  organization: 'Municipal Civil Infrastructure Authority',
  division: 'Structural Safety & Forensic Engineering',
  email: 'marcus.vance@mcia.gov',
  phone: '+1 (555) 019-2834',
  avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
  stats: {
    inspectionsCount: 124,
    defectsLogged: 486,
    criticalSaves: 14
  }
};
