'use client';

import { useState, useEffect } from 'react';
import GeolocationButton from '@/components/GeolocationButton';
import ImageUploader from '@/components/ImageUploader';
import VoiceControls from '@/components/VoiceControls';
import { 
  ShieldCheck, 
  CloudSun, 
  Leaf, 
  AlertCircle, 
  CheckCircle2, 
  Loader2, 
  Sparkles, 
  Activity,
  MapPin,
  Mic,
  Cpu,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Volume2,
  VolumeX,
  Gauge,
  Languages,
  Calculator,
  History,
  User,
  PhoneCall,
  LayoutDashboard,
  Trash2,
  Send,
  UserCheck,
  BarChart3,
  Menu,
  X
} from 'lucide-react';

// UI Dictionary
const t = {
  en: {
    appTitle: "AgriShield Portal",
    appSub: "Autonomous Crop Diagnostics & Localized Advisory System",
    voiceTriggered: "Voice Assistant Triggered:",
    leafScannerTitle: "Leaf & Crop Scanner",
    leafScannerSub: "Upload a clear leaf photo to execute real-time botanical classification and disease diagnosis.",
    runAnalysisBtn: "Run Botanical AI Analysis",
    analyzingBtn: "Processing Vision Model...",
    reportTitle: "Diagnostic Report",
    listenAudio: "Listen Report",
    stopAudio: "Stop Audio",
    weatherHubTitle: "Geo-Advisory & Weather Hub",
    weatherHubSub: "Locate your farm coordinates to receive live microclimate telemetry and automated crop weather advisories.",
    fetchingWeather: "Fetching real-time weather & location telemetry...",
    temp: "Temp",
    humidity: "Humidity",
    wind: "Wind",
    weatherRiskTitle: "Farm Weather Risk Assessment",
    highHumidity: "⚠️ High Humidity Warning: Increased fungal spore germination risk. Monitor foliage closely.",
    heatStress: "☀️ Heat Stress Advisory: High transpiration detected. Ensure drip irrigation is active during early morning.",
    optimalConditions: "✅ Optimal Conditions: Current microclimate parameters are ideal for crop growth.",
    systemTelemetry: "Farm Location & Telemetry",
    gpsPinned: "📍 Local Area Pinned:",
    awaitingGps: "Awaiting farm location sync...",
    promptLang: "English",
    dosageCalc: "Smart Treatment Dosage (per Acre):",
    organicOption: "Organic (Neem / Bio)",
    chemicalOption: "Targeted Chemical",
    navHome: "Dashboard",
    navHistory: "Scan History",
    navExpert: "Tele-Consult",
    navProfile: "Farmer Profile",
    historyTitle: "Past Crop Scan History",
    noHistory: "No saved scans found. Run a new leaf analysis to log records.",
    clearHistory: "Clear All History",
    expertTitle: "Connect with Krishi Expert / Agronomist",
    expertSub: "Send your recent AI diagnostic report directly to an agricultural specialist for 1-on-1 advice.",
    sendWhatsapp: "Send Report via WhatsApp",
    profileTitle: "Farmer Profile & Land Management",
    farmerName: "Farmer Name:",
    landSize: "Land Size (Acres):",
    mainCrops: "Primary Crops:",
    saveProfile: "Save Profile"
  },
  te: {
    appTitle: "అగ్రిషీల్డ్ పోర్టల్",
    appSub: "స్వయంప్రతిపత్తి కలిగిన పంట నిర్ధారణ మరియు స్థానిక సలహా వ్యవస్థ",
    voiceTriggered: "వాయిస్ అసిస్టెంట్ మోడ్ ప్రారంభమైంది:",
    leafScannerTitle: "ఆకు & పంట స్కానర్",
    leafScannerSub: "పంట వర్గీకరణ మరియు రోగ నిర్ధారణ కోసం స్పష్టమైన ఆకు లేదా పంట ఫోటోను అప్‌లోడ్ చేయండి.",
    runAnalysisBtn: "AI పంట విశ్లేషణ ప్రారంభించండి",
    analyzingBtn: "విశ్లేషిస్తోంది...",
    reportTitle: "నిర్ధారణ నివేదిక",
    listenAudio: "వినండి",
    stopAudio: "ఆపండి",
    weatherHubTitle: "వాతావరణ & వ్యవసాయ సలహా కేంద్రం",
    weatherHubSub: "ప్రత్యక్ష వాతావరణ సమాచారం పొందడానికి మీ పొలం స్థానాన్ని నమోదు చేయండి.",
    fetchingWeather: "వాతావరణ వివరాలను మరియు ప్రాంతాన్ని సేకరిస్తోంది...",
    temp: "ఉష్ణోగ్రత",
    humidity: "తేమ",
    wind: "గాలి వేగం",
    weatherRiskTitle: "వాతావరణ ప్రమాద అంచనా",
    highHumidity: "⚠️ అధిక తేమ హెచ్చరిక: తెగుళ్లు వ్యాపించే ప్రమాదం ఉంది. పంట ఆకులను జాగ్రత్తగా పరిశీలించండి.",
    heatStress: "☀️ తీవ్రమైన వేడి హెచ్చరిక: ఉదయం వేళల్లో నీటి పారుదల సక్రమంగా ఉండేలా చూసుకోండి.",
    optimalConditions: "✅ అనుకూలమైన పరిస్థితులు: ప్రస్తుత వాతావరణం పంట ఎదుగుదలకు అనుకూలంగా ఉంది.",
    systemTelemetry: "పొలం గ్రామం / ప్రాంతం",
    gpsPinned: "📍 నమోదు చేయబడిన ప్రాంతం:",
    awaitingGps: "పొలం స్థాన నమోదుకై వేచి ఉంది...",
    promptLang: "Telugu (తెలుగు)",
    dosageCalc: "ఎకరాకు అవసరమైన నివారణ మోతాదు:",
    organicOption: "సేంద్రీయ (వేప నూనె / బయో)",
    chemicalOption: "రసాయన నివారణ",
    navHome: "డాష్‌బోర్డ్",
    navHistory: "చరిత్ర (History)",
    navExpert: "కృషి నిపుణుల సహాయం",
    navProfile: "రైతు వివరాలు",
    historyTitle: "గత పంట పరీక్షల వివరాలు",
    noHistory: "ఇంతకుముందు చేసిన పరీక్షల వివరాలు లేవు.",
    clearHistory: "అన్ని వివరాలను తొలగించు",
    expertTitle: "వ్యవసాయ నిపుణుడిని సంప్రదించండి",
    expertSub: "మీ పంట నివేదికను నేరుగా వాట్సాప్ ద్వారా నిపుణుడికి పంపండి.",
    sendWhatsapp: "వాట్సాప్ ద్వారా నివేదిక పంపండి",
    profileTitle: "రైతు ప్రొఫైల్ వివరాలు",
    farmerName: "రైతు పేరు:",
    landSize: "పొలం విస్తీర్ణం (ఎకరాలు):",
    mainCrops: "ముఖ్యమైన పంటలు:",
    saveProfile: "వివరాలు భద్రపరచండి"
  },
  hi: {
    appTitle: "एग्रीशील्ड पोर्टल",
    appSub: "स्वायत्त फसल निदान और स्थानीय सलाह प्रणाली",
    voiceTriggered: "वॉयस असिस्टेंट सक्रिय:",
    leafScannerTitle: "पत्ती और फसल स्कैनर",
    leafScannerSub: "सटीक फसल निदान के लिए पत्ती की तस्वीर अपलोड करें।",
    runAnalysisBtn: "AI फसल विश्लेषण चलाएं",
    analyzingBtn: "विश्लेषण हो रहा है...",
    reportTitle: "निदान रिपोर्ट",
    listenAudio: "रिपोर्ट सुनें",
    stopAudio: "ऑडियो रोकें",
    weatherHubTitle: "मौसम और कृषि सलाह केंद्र",
    weatherHubSub: "मौसम और कृषि चेतावनियाँ प्राप्त करने के लिए अपने खेत के निर्देशांक दर्ज करें।",
    fetchingWeather: "मौसम और स्थान डेटा प्राप्त किया जा रहा है...",
    temp: "तापमान",
    humidity: "नमी",
    wind: "हवा की गति",
    weatherRiskTitle: "मौसम जोखिम मूल्यांकन",
    highHumidity: "⚠️ उच्च आर्द्रता चेतावनी: कवक फैलने का खतरा। फसलों की निगरानी करें।",
    heatStress: "☀️ गर्मी का तनाव: सुबह के समय सिंचाई सुनिश्चित करें।",
    optimalConditions: "✅ अनुकूल स्थितियां: वर्तमान मौसम फसल की वृद्धि के लिए आदर्श है।",
    systemTelemetry: "खेत का क्षेत्र और विवरण",
    gpsPinned: "📍 दर्ज किया गया क्षेत्र:",
    awaitingGps: "खेत का स्थान सिंक होने की प्रतीक्षा है...",
    promptLang: "Hindi (हिंदी)",
    dosageCalc: "प्रति एकड़ सटीक उपचार खुराक:",
    organicOption: "जैविक (नीम / बायो)",
    chemicalOption: "रसायनिक उपचार",
    navHome: "डैशबोर्ड",
    navHistory: "स्कैन इतिहास",
    navExpert: "कृषि विशेषज्ञ सलाह",
    navProfile: "किसान प्रोफाइल",
    historyTitle: "पिछली फसल जांच का इतिहास",
    noHistory: "कोई पुराना स्कैन रिकॉर्ड नहीं मिला।",
    clearHistory: "इतिहास साफ़ करें",
    expertTitle: "कृषि विशेषज्ञ से संपर्क करें",
    expertSub: "अपनी फसल रिपोर्ट सीधे व्हाट्सएप के माध्यम से विशेषज्ञ को भेजें।",
    sendWhatsapp: "व्हाट्सएप द्वारा रिपोर्ट भेजें",
    profileTitle: "किसान प्रोफाइल और भूमि प्रबंधन",
    farmerName: "किसान का नाम:",
    landSize: "भूमि का आकार (एकड़):",
    mainCrops: "मुख्य फसलें:",
    saveProfile: "प्रोफाइल सुरक्षित करें"
  }
};

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [areaName, setAreaName] = useState(''); // Stores village/mandal/city name
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState('');
  const [voiceQuery, setVoiceQuery] = useState('');
  
  // Navigation & Menu State
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Language State
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const ui = t[selectedLanguage] || t.en;

  // Diagnostic state
  const [analyzing, setAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Treatment Calculator Mode
  const [treatmentType, setTreatmentType] = useState('organic');

  // Text-To-Speech state
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Scan History State
  const [historyList, setHistoryList] = useState([]);

  // Farmer Profile State
  const [profile, setProfile] = useState({
    name: 'Ramesh Kumar',
    acres: '5.5',
    crops: 'Tomato, Paddy, Cotton'
  });
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  useEffect(() => {
    const savedHistory = localStorage.getItem('agrishield_history');
    if (savedHistory) {
      try { setHistoryList(JSON.parse(savedHistory)); } catch (e) { console.error(e); }
    }
    const savedProfile = localStorage.getItem('agrishield_profile');
    if (savedProfile) {
      try { setProfile(JSON.parse(savedProfile)); } catch (e) { console.error(e); }
    }
  }, []);

  const saveScanToHistory = (reportText, imageSrc) => {
    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      report: reportText,
      image: imageSrc,
      lang: selectedLanguage
    };
    const updated = [newEntry, ...historyList];
    setHistoryList(updated);
    localStorage.setItem('agrishield_history', JSON.stringify(updated));
  };

  const clearAllHistory = () => {
    setHistoryList([]);
    localStorage.removeItem('agrishield_history');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem('agrishield_profile', JSON.stringify(profile));
    setProfileSavedMsg('Profile updated successfully!');
    setTimeout(() => setProfileSavedMsg(''), 3000);
  };

  // Fetch Weather AND Local Area Name (Reverse Geocoding)
  const fetchWeatherData = async (coords) => {
    setWeatherLoading(true);
    setWeatherError('');
    try {
      const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
      if (!apiKey) throw new Error("Missing NEXT_PUBLIC_OPENWEATHER_API_KEY");

      // 1. Fetch Weather Data
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${coords.latitude}&lon=${coords.longitude}&units=metric&appid=${apiKey}`
      );
      const weatherData = await weatherRes.json();
      if (!weatherRes.ok) throw new Error(weatherData.message || 'Failed to fetch weather.');

      // 2. Fetch Reverse Geocoding for Local Area / Village / Mandal Name
      let localizedArea = weatherData.name || 'Local Farm Region';
      try {
        const geoRes = await fetch(
          `https://api.openweathermap.org/geo/1.0/reverse?lat=${coords.latitude}&lon=${coords.longitude}&limit=1&appid=${apiKey}`
        );
        const geoData = await geoRes.json();
        if (geoData && geoData.length > 0) {
          const area = geoData[0];
          // Construct area name: e.g. "Tadepalle, Guntur" or "Mandal Name, District"
          localizedArea = area.name + (area.state ? `, ${area.state}` : '');
        }
      } catch (geoErr) {
        console.warn("Reverse geocoding fallback used:", geoErr);
      }

      setAreaName(localizedArea);

      setWeather({
        city: localizedArea,
        temp: Math.round(weatherData.main.temp),
        humidity: weatherData.main.humidity,
        windSpeed: weatherData.wind.speed,
        condition: weatherData.weather[0]?.main || 'Clear',
        description: weatherData.weather[0]?.description || 'Clear sky'
      });
    } catch (err) {
      console.error(err);
      setWeatherError(err.message || 'Unable to load weather forecast.');
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleLocationFetched = (coords) => {
    setLocation(coords);
    fetchWeatherData(coords);
  };

  const handleRunDiagnosis = async () => {
    if (!selectedImage) return;
    setAnalyzing(true);
    setDiagnosis(null);
    setErrorMsg('');

    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      if (!apiKey) throw new Error("Missing Gemini API key");

      const base64Data = selectedImage.split(',')[1];
      const mimeType = selectedImage.substring(selectedImage.indexOf(":") + 1, selectedImage.indexOf(";"));

      const promptText = `Analyze this crop/leaf image in detail and write the response ENTIRELY in pure ${ui.promptLang}.

STRICT RULES:
- Write EVERYTHING exclusively in ${ui.promptLang} script.
- Do NOT include any English words, English letters, or English translations inside brackets/parentheses.

Structure response:
1. Plant / Crop Type
2. Leaf Condition or Specific Disease / Pest Name
3. Confidence Level (%)
4. Severity Level (Low, Moderate, or High)
5. Recommended Action Plan`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }, { inline_data: { mime_type: mimeType || 'image/jpeg', data: base64Data } }] }],
          }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'Analysis failed.');

      const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (resultText) {
        setDiagnosis(resultText);
        saveScanToHistory(resultText, selectedImage);
      } else {
        throw new Error("No response text generated.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to analyze image.');
    } finally {
      setAnalyzing(false);
    }
  };

  const toggleSpeech = (textToSpeak) => {
    const text = textToSpeak || diagnosis;
    if (!text) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const cleanText = text.replace(/[*#]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.9;

      if (selectedLanguage === 'te') utterance.lang = 'te-IN';
      else if (selectedLanguage === 'hi') utterance.lang = 'hi-IN';
      else utterance.lang = 'en-US';

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderFormattedDiagnosis = (text) => {
    if (!text) return null;
    const cleanLine = (str) => str.replace(/[*#]/g, '').trim();
    const lines = text.split('\n').filter(line => line.trim().length > 0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
        {lines.map((line, idx) => {
          const formatted = cleanLine(line);
          if (!formatted) return null;
          const isHeading = /^\d+\./.test(line.trim()) || line.includes(':');

          return (
            <div 
              key={idx} 
              style={{
                padding: '14px',
                borderRadius: '16px',
                border: '1px solid ' + (isHeading ? 'rgba(16, 185, 129, 0.4)' : 'rgba(51, 65, 85, 0.6)'),
                backgroundColor: isHeading ? 'rgba(6, 78, 59, 0.6)' : 'rgba(15, 23, 42, 0.6)',
                color: isHeading ? '#a7f3d0' : '#cbd5e1',
                fontSize: '12px'
              }}
            >
              <p style={{ margin: 0, lineHeight: '1.6' }}>{formatted}</p>
            </div>
          );
        })}
      </div>
    );
  };

  const handleWhatsappShare = () => {
    if (!diagnosis) return;
    const textToShare = `*AgriShield AI Diagnostic Report*\nFarmer: ${profile.name} (${profile.acres} Acres)\n\n${diagnosis.replace(/[*#]/g, '')}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(textToShare)}`;
    window.open(url, '_blank');
  };

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#020617', color: '#f8fafc', padding: '20px', fontFamily: 'sans-serif' }}>
      
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* HEADER BAR */}
        <header style={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', padding: '16px 24px', borderRadius: '24px', border: '1px solid rgba(16, 185, 129, 0.3)', position: 'relative' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            
            {/* LEFT SIDE: HAMBURGER MENU BUTTON + LANGUAGE BUTTONS */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              
              {/* Hamburger Button */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px 14px',
                  backgroundColor: 'rgba(6, 78, 59, 0.8)',
                  border: '1px solid rgba(16, 185, 129, 0.5)',
                  borderRadius: '14px',
                  color: '#a7f3d0',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '14px'
                }}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

              {/* Language Switcher */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: 'rgba(2, 44, 34, 0.8)', padding: '4px', borderRadius: '14px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                <Languages size={16} style={{ color: '#34d399', marginLeft: '6px' }} />
                {[
                  { code: 'en', label: 'English' },
                  { code: 'te', label: 'తెలుగు' },
                  { code: 'hi', label: 'हिंदी' }
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    style={{
                      padding: '6px 12px',
                      fontSize: '12px',
                      borderRadius: '10px',
                      border: 'none',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      backgroundColor: selectedLanguage === lang.code ? '#10b981' : 'transparent',
                      color: selectedLanguage === lang.code ? '#020617' : '#94a3b8'
                    }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

            </div>

            {/* TITLE */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldCheck size={32} style={{ color: '#34d399' }} />
              <div>
                <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 'bold', color: '#f8fafc' }}>{ui.appTitle}</h1>
                <p style={{ margin: 0, fontSize: '11px', color: '#94a3b8' }}>{ui.appSub}</p>
              </div>
            </div>

            {/* RIGHT SIDE: VOICE CONTROLS */}
            <VoiceControls onSpeechResult={(text) => setVoiceQuery(text)} />

          </div>

          {/* EXPANDABLE HAMBURGER DROPDOWN MENU */}
          {isMenuOpen && (
            <div 
              style={{
                position: 'absolute',
                top: '75px',
                left: '24px',
                width: '220px',
                backgroundColor: '#0f172a',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                borderRadius: '16px',
                padding: '10px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
                zIndex: 100,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <button
                onClick={() => { setActiveTab('home'); setIsMenuOpen(false); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === 'home' ? '#10b981' : 'transparent',
                  color: activeTab === 'home' ? '#020617' : '#f8fafc',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <LayoutDashboard size={16} /> {ui.navHome}
              </button>

              <button
                onClick={() => { setActiveTab('history'); setIsMenuOpen(false); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === 'history' ? '#10b981' : 'transparent',
                  color: activeTab === 'history' ? '#020617' : '#f8fafc',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <History size={16} /> {ui.navHistory} ({historyList.length})
              </button>

              <button
                onClick={() => { setActiveTab('expert'); setIsMenuOpen(false); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === 'expert' ? '#10b981' : 'transparent',
                  color: activeTab === 'expert' ? '#020617' : '#f8fafc',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <PhoneCall size={16} /> {ui.navExpert}
              </button>

              <button
                onClick={() => { setActiveTab('profile'); setIsMenuOpen(false); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === 'profile' ? '#10b981' : 'transparent',
                  color: activeTab === 'profile' ? '#020617' : '#f8fafc',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <User size={16} /> {ui.navProfile}
              </button>
            </div>
          )}

        </header>

        {/* ANALYTICS OVERVIEW BAR */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '14px', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BarChart3 size={24} style={{ color: '#34d399' }} />
            <div>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{historyList.length}</div>
              <div style={{ fontSize: '10px', color: '#94a3b8' }}>SCANS EXECUTED</div>
            </div>
          </div>

          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '14px', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.3)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Sun size={24} style={{ color: '#fbbf24' }} />
            <div>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{weather ? `${weather.temp}°C` : 'Syncing...'}</div>
              <div style={{ fontSize: '10px', color: '#94a3b8' }}>FARM TELEMETRY</div>
            </div>
          </div>
        </div>

        {/* Voice Assistant Banner */}
        {voiceQuery && (
          <div style={{ padding: '12px 16px', backgroundColor: 'rgba(6, 78, 59, 0.6)', border: '1px solid rgba(16, 185, 129, 0.4)', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
            <Mic size={16} style={{ color: '#34d399' }} />
            <span><strong>{ui.voiceTriggered}</strong> "{voiceQuery}"</span>
          </div>
        )}

        {/* TAB 1: MAIN DASHBOARD */}
        {activeTab === 'home' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
            
            {/* CROP SCANNER */}
            <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '20px', borderRadius: '24px', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Leaf size={18} style={{ color: '#34d399' }} /> {ui.leafScannerTitle}
                </h2>
              </div>
              <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>{ui.leafScannerSub}</p>
              
              <ImageUploader onImageSelected={(img) => {
                setSelectedImage(img);
                setDiagnosis(null);
                setErrorMsg('');
                if (window.speechSynthesis) window.speechSynthesis.cancel();
                setIsSpeaking(false);
              }} />

              {selectedImage && (
                <button 
                  onClick={handleRunDiagnosis}
                  disabled={analyzing}
                  style={{
                    padding: '12px',
                    backgroundColor: '#10b981',
                    color: '#020617',
                    fontWeight: 'bold',
                    fontSize: '13px',
                    border: 'none',
                    borderRadius: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  {analyzing ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                  {analyzing ? ui.analyzingBtn : ui.runAnalysisBtn}
                </button>
              )}

              {errorMsg && (
                <div style={{ padding: '12px', backgroundColor: 'rgba(127, 29, 29, 0.6)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '12px', fontSize: '12px', color: '#fca5a5' }}>
                  {errorMsg}
                </div>
              )}

              {diagnosis && (
                <div style={{ marginTop: '16px', padding: '16px', backgroundColor: '#020617', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.4)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 'bold', color: '#34d399', fontSize: '13px' }}>{ui.reportTitle}</span>
                    <button
                      onClick={() => toggleSpeech()}
                      style={{ padding: '6px 12px', backgroundColor: 'rgba(16, 185, 129, 0.2)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#6ee7b7', borderRadius: '10px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' }}
                    >
                      {isSpeaking ? ui.stopAudio : ui.listenAudio}
                    </button>
                  </div>

                  {/* Treatment Dosage Calculator */}
                  <div style={{ padding: '10px', backgroundColor: 'rgba(6, 78, 59, 0.4)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                    <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#6ee7b7', marginBottom: '8px' }}>{ui.dosageCalc}</div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => setTreatmentType('organic')}
                        style={{ flex: 1, padding: '6px', fontSize: '11px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: treatmentType === 'organic' ? '#10b981' : '#0f172a', color: treatmentType === 'organic' ? '#020617' : '#94a3b8' }}
                      >
                        🌿 {ui.organicOption}
                      </button>
                      <button
                        onClick={() => setTreatmentType('chemical')}
                        style={{ flex: 1, padding: '6px', fontSize: '11px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: treatmentType === 'chemical' ? '#f59e0b' : '#0f172a', color: treatmentType === 'chemical' ? '#020617' : '#94a3b8' }}
                      >
                        🧪 {ui.chemicalOption}
                      </button>
                    </div>
                  </div>

                  {renderFormattedDiagnosis(diagnosis)}
                </div>
              )}
            </div>

            {/* WEATHER HUB */}
            <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '20px', borderRadius: '24px', border: '1px solid rgba(20, 184, 166, 0.3)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24' }}>
                  <CloudSun size={18} /> {ui.weatherHubTitle}
                </h2>
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 16px 0' }}>{ui.weatherHubSub}</p>

                <GeolocationButton onLocationFetched={handleLocationFetched} />

                {weatherLoading && (
                  <div style={{ padding: '12px', fontSize: '12px', color: '#fbbf24', textAlign: 'center', marginTop: '12px' }}>
                    {ui.fetchingWeather}
                  </div>
                )}

                {weather && (
                  <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', textTransform: 'uppercase', fontSize: '10px' }}>
                      <div style={{ backgroundColor: '#020617', padding: '10px', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#fef08a' }}>{weather.temp}°C</div>
                        <div>{ui.temp}</div>
                      </div>
                      <div style={{ backgroundColor: '#020617', padding: '10px', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#93c5fd' }}>{weather.humidity}%</div>
                        <div>{ui.humidity}</div>
                      </div>
                      <div style={{ backgroundColor: '#020617', padding: '10px', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(20, 184, 166, 0.3)' }}>
                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#99f6e4' }}>{weather.windSpeed}m/s</div>
                        <div>{ui.wind}</div>
                      </div>
                    </div>

                    <div style={{ padding: '12px', backgroundColor: 'rgba(6, 78, 59, 0.4)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: '12px' }}>
                      <strong>{ui.weatherRiskTitle}:</strong>
                      <p style={{ margin: '4px 0 0 0', color: '#cbd5e1' }}>
                        {weather.humidity > 70 ? ui.highHumidity : weather.temp > 35 ? ui.heatStress : ui.optimalConditions}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* LOCAL AREA / VILLAGE / MANDAL TELEMETRY DISPLAY */}
              <div style={{ padding: '12px', backgroundColor: '#020617', borderRadius: '12px', border: '1px solid #1e293b', fontSize: '12px', color: '#a7f3d0', marginTop: '16px', fontWeight: 'bold' }}>
                <MapPin size={16} style={{ color: '#34d399', marginRight: '6px', verticalAlign: 'middle' }} />
                {areaName ? `${ui.gpsPinned} ${areaName}` : ui.awaitingGps}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: SCAN HISTORY */}
        {activeTab === 'history' && (
          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '20px', borderRadius: '24px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: 'bold', margin: 0 }}>{ui.historyTitle}</h2>
              {historyList.length > 0 && (
                <button onClick={clearAllHistory} style={{ padding: '6px 12px', backgroundColor: 'rgba(127, 29, 29, 0.6)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '10px', cursor: 'pointer', fontSize: '11px' }}>
                  {ui.clearHistory}
                </button>
              )}
            </div>

            {historyList.length === 0 ? (
              <p style={{ fontSize: '12px', color: '#64748b', textAlign: 'center' }}>{ui.noHistory}</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
                {historyList.map(item => (
                  <div key={item.id} style={{ backgroundColor: '#020617', padding: '14px', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: '12px' }}>
                    <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '8px' }}>{item.date}</div>
                    {item.image && <img src={item.image} alt="Scan" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }} />}
                    <p style={{ margin: 0, maxHeight: '100px', overflowY: 'auto' }}>{item.report}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: TELE-CONSULT */}
        {activeTab === 'expert' && (
          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '20px', borderRadius: '24px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 'bold', margin: '0 0 12px 0' }}>{ui.expertTitle}</h2>
            <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>{ui.expertSub}</p>
            
            <button 
              onClick={handleWhatsappShare} 
              disabled={!diagnosis}
              style={{ padding: '12px 20px', backgroundColor: '#10b981', color: '#020617', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}
            >
              {ui.sendWhatsapp}
            </button>
          </div>
        )}

        {/* TAB 4: FARMER PROFILE */}
        {activeTab === 'profile' && (
          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '20px', borderRadius: '24px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 'bold', margin: '0 0 16px 0' }}>{ui.profileTitle}</h2>
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
              <div>
                <label style={{ fontSize: '11px', color: '#94a3b8' }}>{ui.farmerName}</label>
                <input type="text" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} style={{ width: '100%', padding: '10px', backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', borderRadius: '10px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: '#94a3b8' }}>{ui.landSize}</label>
                <input type="text" value={profile.acres} onChange={e => setProfile({...profile, acres: e.target.value})} style={{ width: '100%', padding: '10px', backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', borderRadius: '10px', fontSize: '12px' }} />
              </div>
              <button type="submit" style={{ padding: '10px', backgroundColor: '#10b981', color: '#020617', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>
                {ui.saveProfile}
              </button>
            </form>
          </div>
        )}

      </div>
    </main>
  );
}