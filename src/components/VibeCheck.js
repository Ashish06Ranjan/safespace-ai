import { Info, Loader2 } from "lucide-react";

export default function VibeCheck({ context, setContext, checkSafetyVibe, loading }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-lg mb-6">

      {/* HEADER */}
      <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-3 flex items-center gap-2">
        <Info size={16} />
        Surroundings Check
      </h2>

      {/* TEXT INPUT */}
      <textarea
        className="w-full bg-black/30 border border-white/10 rounded-xl p-4 text-sm 
        focus:ring-2 focus:ring-blue-500 outline-none resize-none"
        placeholder="Describe your situation (e.g., I'm walking alone at night and feel unsafe...)"
        rows="3"
        value={context}
        onChange={(e) => setContext(e.target.value)}
      />

      {/* BUTTON */}
      <button
        onClick={checkSafetyVibe}
        disabled={loading}
        className={`mt-4 w-full py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition
        ${
          loading
            ? "bg-gray-600 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90"
        }`}
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            Analyzing...
          </>
        ) : (
          "Run Safety Check"
        )}
      </button>

      {/* UX HINT */}
      <p className="text-xs text-gray-400 mt-3 text-center">
        💡 Describe your surroundings clearly for better accuracy
      </p>
    </div>
  );
}