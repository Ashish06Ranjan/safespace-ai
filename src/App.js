import React, { useState, useEffect } from 'react';
import { ShieldAlert, MapPin } from 'lucide-react';
import SOSButton from './components/SOSButton';
import VibeCheck from './components/VibeCheck';
import ResultCard from './components/ResultCard';

function App() {
  const [context, setContext] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isEmergency, setIsEmergency] = useState(false);
  const [location, setLocation] = useState(null);
  const [emergencyContact, setEmergencyContact] = useState("+919876543210");

  const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

  // 📍 ALWAYS TRACK LOCATION
  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition((pos) => {
      setLocation({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      });
    });

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // 🚨 SOS FUNCTION
  const handleSOS = () => {
    setIsEmergency(true);

    if (!location) {
      alert("Location not ready yet!");
      return;
    }

    const { lat, lng } = location;

    const mapsLink = `https://maps.google.com/?q=${lat},${lng}`;
    const message = `🚨 EMERGENCY!\nI need help.\nMy live location:\n${mapsLink}`;

    // 📩 WhatsApp
    window.open(
      `https://wa.me/${emergencyContact}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    // 📞 Call
    window.location.href = "tel:112";

    // 🚓 + 🏥 Routes
    window.open(`https://www.google.com/maps/dir/${lat},${lng}/police+station`);
    window.open(`https://www.google.com/maps/dir/${lat},${lng}/hospital`);
  };

  // 🧠 SAFE ROUTING LOGIC
  const getSafePlace = (analysis) => {
    if (!analysis) return null;

    if (analysis.risk === "high") {
      return {
        type: "POLICE STATION",
        query: "police station",
        color: "text-red-400"
      };
    }

    if (analysis.risk === "medium") {
      return {
        type: "HOSPITAL",
        query: "hospital",
        color: "text-blue-400"
      };
    }

    return {
      type: "SAFE PUBLIC AREA",
      query: "shopping mall",
      color: "text-green-400"
    };
  };

  const safePlace = getSafePlace(analysis);

  // 🧠 AI ANALYSIS
  const checkSafetyVibe = async () => {
    if (!context) return;
    setLoading(true);

    const dangerKeywords = [
      "alone","dark","followed","help","stranger",
      "unsafe","scared","threat","creepy"
    ];

    const keywordScore = dangerKeywords.some(word =>
      context.toLowerCase().includes(word)
    ) ? 30 : 0;

    const prompt = `
    You are a personal safety AI.

    Analyze:
    "${context}"

    Return JSON:
    {
      "score": number,
      "risk": "low | medium | high",
      "advice": "actionable advice",
      "reason": "why risky"
    }
    `;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        }
      );

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
      const parsed = JSON.parse(text.replace(/```json|```/g, ''));

      const finalScore = Math.min(100, (parsed.score || 50) + keywordScore);

      setAnalysis({
        score: finalScore,
        risk: parsed.risk || "medium",
        nudge: parsed.advice || "Stay alert",
        reason: parsed.reason || "General risk detected"
      });

    } catch {
      setAnalysis({
        score: 50,
        risk: "medium",
        nudge: "AI failed",
        reason: "Fallback triggered"
      });
    }

    setLoading(false);
  };

  return (
    <div className={`min-h-screen p-6 ${
      isEmergency ? "bg-red-900 animate-pulse" : "bg-slate-900"
    } text-white`}>

      {/* HEADER */}
      <h1 className="text-3xl font-bold flex items-center gap-2 mb-6">
        <ShieldAlert /> SafeSpace AI
      </h1>

      {/* 🚨 EMERGENCY MODE */}
      {isEmergency && (
        <div className="bg-red-600 p-3 rounded mb-4 text-center font-bold">
          🚨 EMERGENCY MODE ACTIVE
        </div>
      )}

      {/* CONTACT INPUT */}
      <input
        value={emergencyContact}
        onChange={(e) => setEmergencyContact(e.target.value)}
        className="mb-4 p-2 w-full bg-slate-800 rounded"
        placeholder="Emergency Contact (+91...)"
      />

      {/* SOS */}
      <SOSButton isEmergency={isEmergency} handleSOS={handleSOS} />

      {/* AI */}
      <VibeCheck
        context={context}
        setContext={setContext}
        checkSafetyVibe={checkSafetyVibe}
        loading={loading}
      />

      {/* RESULT */}
      <ResultCard analysis={analysis} />

      {/* 🛡 SMART SAFE ROUTING */}
      {safePlace && location && (
        <div className="mt-4 p-4 bg-slate-800 rounded-xl border border-white/10">
          <h3 className="text-sm text-gray-400 mb-2">
            🛡 Recommended Safe Route
          </h3>

          <p className={`font-bold ${safePlace.color}`}>
            Go to nearest {safePlace.type}
          </p>

          <a
            href={`https://www.google.com/maps/dir/${location.lat},${location.lng}/${safePlace.query}`}
            target="_blank"
            rel="noreferrer"
            className="block mt-2 underline text-blue-400"
          >
            🚀 Navigate Now
          </a>
        </div>
      )}

      {/* 🗺 LIVE MAP */}
      {location && (
        <div className="mt-6 p-4 bg-slate-800 rounded-xl">
          <p className="text-sm mb-2">
            📍 {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
          </p>

          <iframe
            title="map"
            width="100%"
            height="250"
            className="rounded-lg"
            src={`https://maps.google.com/maps?q=${location.lat},${location.lng}&z=15&output=embed`}
          />

          <div className="mt-3 flex flex-col gap-1 text-sm">
            <a
              href={`https://www.google.com/maps/dir/${location.lat},${location.lng}/police+station`}
              target="_blank"
              rel="noreferrer"
              className="text-green-400"
            >
              🚓 Police Route
            </a>

            <a
              href={`https://www.google.com/maps/dir/${location.lat},${location.lng}/hospital`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400"
            >
              🏥 Hospital Route
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;