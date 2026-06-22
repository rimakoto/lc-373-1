import { motion, AnimatePresence } from 'framer-motion';

interface ChopsticksProps {
  show: boolean;
}

export default function Chopsticks({ show }: ChopsticksProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-20"
          style={{ top: '8%' }}
          initial={{ y: -120, rotate: -35, opacity: 0 }}
          animate={{
            y: [0, -15, 5, 0],
            rotate: [-35, -20, -28, -25],
            opacity: 1,
          }}
          transition={{
            duration: 0.9,
            times: [0, 0.5, 0.75, 1],
            ease: 'easeOut',
          }}
          exit={{ y: -80, opacity: 0, transition: { duration: 0.3 } }}
        >
          <svg
            width="180"
            height="200"
            viewBox="0 0 180 200"
            style={{ filter: 'drop-shadow(3px 5px 4px rgba(0,0,0,0.2))' }}
          >
            <defs>
              <linearGradient id="chopstick1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B5A2B" />
                <stop offset="30%" stopColor="#D29560" />
                <stop offset="60%" stopColor="#B8824A" />
                <stop offset="100%" stopColor="#6B4423" />
              </linearGradient>
              <linearGradient id="chopstick2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7A4E24" />
                <stop offset="30%" stopColor="#C08550" />
                <stop offset="60%" stopColor="#A67340" />
                <stop offset="100%" stopColor="#5C3A1D" />
              </linearGradient>
            </defs>

            <g transform="rotate(-25, 90, 100)">
              <rect
                x="58"
                y="10"
                width="8"
                height="175"
                rx="4"
                fill="url(#chopstick1)"
                stroke="#3D2B1F"
                strokeWidth="1"
              />
              <path
                d="M 58 10 Q 62 5 66 10 L 66 18 Q 62 22 58 18 Z"
                fill="#5C3A1D"
                stroke="#3D2B1F"
                strokeWidth="0.8"
              />

              <rect
                x="78"
                y="10"
                width="8"
                height="175"
                rx="4"
                fill="url(#chopstick2)"
                stroke="#3D2B1F"
                strokeWidth="1"
              />
              <path
                d="M 78 10 Q 82 5 86 10 L 86 18 Q 82 22 78 18 Z"
                fill="#4D3018"
                stroke="#3D2B1F"
                strokeWidth="0.8"
              />

              <g stroke="#5C3A1D" strokeWidth="0.6" opacity="0.4">
                <line x1="60" y1="35" x2="64" y2="35" />
                <line x1="59.5" y1="55" x2="64.5" y2="55" />
                <line x1="60" y1="75" x2="64" y2="75" />
                <line x1="59.5" y1="95" x2="64.5" y2="95" />
                <line x1="60" y1="115" x2="64" y2="115" />
                <line x1="80" y1="45" x2="84" y2="45" />
                <line x1="79.5" y1="65" x2="84.5" y2="65" />
                <line x1="80" y1="85" x2="84" y2="85" />
                <line x1="79.5" y1="105" x2="84.5" y2="105" />
                <line x1="80" y1="125" x2="84" y2="125" />
              </g>
            </g>
          </svg>

          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-2 text-4xl"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1], opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            ✨
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
