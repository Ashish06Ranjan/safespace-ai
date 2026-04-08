import { motion } from "framer-motion";

export default function SOSButton({ isEmergency, handleSOS }) {
  return (
    <div className="flex flex-col items-center mb-8">
      <motion.button
        whileTap={{ scale: 0.85 }}
        animate={{
          boxShadow: isEmergency
            ? "0 0 60px red"
            : "0 0 20px rgba(255,0,0,0.5)"
        }}
        onClick={handleSOS}
        className="w-40 h-40 rounded-full bg-red-600 text-white text-3xl font-bold"
      >
        SOS
      </motion.button>
    </div>
  );
}