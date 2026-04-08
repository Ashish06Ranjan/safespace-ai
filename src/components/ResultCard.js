import { motion } from "framer-motion";

export default function ResultCard({ analysis }) {
  if (!analysis) return null;

  const color =
    analysis.score >= 70 ? "bg-green-500" :
    analysis.score >= 40 ? "bg-yellow-500" :
    "bg-red-500";

  return (
    <motion.div className="p-4 bg-slate-800 rounded mt-4">
      <h3 className="text-sm text-gray-400">Safety Score</h3>

      <div className="text-2xl font-bold">{analysis.score}%</div>

      <div className="w-full h-2 bg-gray-700 rounded mt-2">
        <div className={`${color} h-full`} style={{ width: `${analysis.score}%` }} />
      </div>

      <p className="mt-2 italic">{analysis.nudge}</p>
      <p className="text-xs text-gray-400 mt-1">💡 {analysis.reason}</p>
    </motion.div>
  );
}