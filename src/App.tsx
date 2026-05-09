/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo } from 'react';

export default function App() {
  // Generate dots dynamically to keep the JSX clean
  const dots = useMemo(() => {
    return Array.from({ length: 93 }).map((_, i) => ({
      id: i + 1,
    }));
  }, []);

  return (
    <div className="flex h-screen items-center justify-center bg-[#111] overflow-hidden">
      <style>{`
        :root {
          --pink-bg: #f8b1c2;
          --cake-brown: #6d4c41;
          --cake-layer: #5d4037;
          --text-color: #c2185b;
        }

        .birthday-card {
          width: 400px;
          height: 350px;
          background-color: var(--pink-bg);
          border-radius: 30px;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(0,0,0,0.4);
        }

        /* --- 1. KUE (CAKE) --- */
        .cake-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin-bottom: 5px;
          position: relative;
          z-index: 10;
        }

        .base-plate {
          width: 160px;
          height: 5px;
          background: rgba(255,255,255,0.7);
          border-radius: 10px;
          margin-top: 2px;
          opacity: 0;
          animation: popUp 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards 0.3s;
        }

        .cake-base {
          width: 140px;
          height: 55px;
          background: var(--cake-brown);
          border-radius: 4px;
          position: relative;
          box-shadow: 0 2px 0 rgba(0,0,0,0.15);
          opacity: 0;
          animation: stackUp 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards 0.8s;
        }

        /* Layer garis tengah kue */
        .cake-base::after {
          content: '';
          position: absolute;
          top: 35%;
          left: 0;
          width: 100%;
          height: 3px;
          background: rgba(0,0,0,0.1);
        }

        /* Icing Putih di atas */
        .icing {
          position: absolute;
          top: -3px;
          left: 0;
          width: 100%;
          height: 12px;
          background: #fff;
          border-radius: 4px 4px 0 0;
          z-index: 2;
          opacity: 0;
          animation: fadeIn 0.5s ease-out forwards 1.5s;
        }

        /* Efek Tetesan Icing (Drips) */
        .drip {
          position: absolute;
          top: 8px;
          width: 10px;
          height: 18px;
          background: #fff;
          border-radius: 0 0 10px 10px;
          z-index: 2;
          opacity: 0;
          transform-origin: top;
          animation: drip-down 0.6s ease-out forwards;
        }
        .drip:nth-child(1) { left: 10px; height: 22px; animation-delay: 1.8s; }
        .drip:nth-child(2) { left: 35px; height: 16px; animation-delay: 2.0s; }
        .drip:nth-child(3) { left: 65px; height: 25px; animation-delay: 2.2s; }
        .drip:nth-child(4) { left: 95px; height: 14px; animation-delay: 2.4s; }
        .drip:nth-child(5) { left: 120px; height: 19px; animation-delay: 2.6s; }

        .candle {
          width: 10px;
          height: 45px;
          background: #fff;
          margin-bottom: -5px;
          position: relative;
          z-index: 15;
          border-radius: 2px;
          opacity: 0;
          animation: stackUp 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards 3.0s;
        }
        
        .candle::after {
          content: '';
          position: absolute;
          top: 15px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #ffb6c1;
        }

        .flame {
          width: 14px;
          height: 22px;
          background: #ffd700;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          position: absolute;
          top: -24px;
          left: -2px;
          box-shadow: 0 0 15px rgba(255, 215, 0, 0.8), 0 0 25px rgba(255, 215, 0, 0.4);
          opacity: 0;
          animation: flicker 0.15s infinite alternate, fadeIn 0.3s ease-out forwards 3.6s;
        }

        /* --- 2. TEKS --- */
        .text-container {
          margin-top: 25px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .message {
          color: var(--text-color);
          font-family: var(--font-script);
          font-size: 2.2em;
          white-space: nowrap;
          opacity: 0;
          animation: fadeIn 1s ease-out forwards 4s;
        }

        /* --- animations --- */
        @keyframes popUp {
          0% { transform: scale(0); opacity: 0; }
          70% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes stackUp {
          0% { transform: translateY(20px) scaleY(0); opacity: 0; }
          100% { transform: translateY(0) scaleY(1); opacity: 1; }
        }

        @keyframes drip-down {
          0% { transform: scaleY(0); opacity: 0; }
          100% { transform: scaleY(1); opacity: 1; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes flicker {
          0% { transform: rotate(-2deg) scale(0.9); }
          100% { transform: rotate(2deg) scale(1.1); }
        }

        /* --- KONFETI --- */
        .dot {
          position: absolute;
          top: -20px;
          background-color: #fff;
          border-radius: 50%;
          animation: fall linear infinite;
          z-index: 1;
        }

        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(400px) rotate(360deg); opacity: 0; }
        }

        /* Variasi dot sebaran sesuai kode lama */
        ${Array.from({ length: 93 }).map((_, i) => {
          const id = i + 1;
          const left = i < 33 ? (i * 3) + 2 : (Math.random() * 98);
          const size = 6 + (id % 10);
          const duration = 2.5 + (id % 4);
          const delay = (id % 30) / 10;
          const colors = ['#fff', '#ffb6c1', '#ffd700'];
          const bgColor = colors[id % 3];
          
          return `
            .dot:nth-child(${id}) {
              left: ${left}%;
              width: ${size}px;
              height: ${size}px;
              animation-duration: ${duration}s;
              animation-delay: ${delay}s;
              background-color: ${bgColor};
            }
          `;
        }).join('')}
      `}</style>

      <div className="birthday-card" id="card">
        {/* Animated Background Confetti */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {dots.map(dot => (
            <div key={dot.id} className="dot" />
          ))}
        </div>

        <div className="cake-container">
          <div className="candle">
            <div className="flame"></div>
          </div>
          <div className="cake-base">
            <div className="icing"></div>
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
          </div>
          <div className="base-plate"></div>
        </div>

        <div className="text-container">
          <div className="message" id="message">
             Happy Birthday my friend!
          </div>
        </div>
      </div>
    </div>
  );
}
