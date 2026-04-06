import React from 'react';
import '../styles/SentimentGauge.css';

interface SentimentGaugeProps {
  value: number; // 0-100
  label: string;
}

const SentimentGauge: React.FC<SentimentGaugeProps> = ({ value, label }) => {
  // Clamp value between 0 and 100
  const clampedValue = Math.max(0, Math.min(100, value));
  
  // Calculate color: green (0) -> yellow (50) -> red (100)
  const getColor = (val: number): string => {
    let color = '';
    if (val <= 50) {
      // Green to Yellow: 0-50
      const ratio = val / 50;
      const red = Math.round(255 * ratio);
      const green = 255;
      const blue = 0;
      color = `rgb(${red}, ${green}, ${blue})`;
    } else {
      // Yellow to Red: 50-100
      const ratio = (val - 50) / 50;
      const red = 255;
      const green = Math.round(255 * (1 - ratio));
      const blue = 0;
      color = `rgb(${red}, ${green}, ${blue})`;
    }
    return color;
  };

  const fillColor = getColor(clampedValue);
  const rotationDegrees = (clampedValue / 100) * 180 - 90; // -90 to 90 degrees

  return (
    <div className="sentiment-gauge">
      <h3>Temperatur</h3>
      
      <div className="gauge-container">
        {/* Gauge background */}
        <svg className="gauge-svg" viewBox="0 0 200 120">
          {/* Semi-circle background */}
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#2ecc71', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#f1c40f', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#e74c3c', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          
          {/* Gradient arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            stroke="url(#gaugeGradient)"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
          />
          
          {/* Tick marks and labels */}
          <g fontSize="12" fill="#666">
            {[0, 25, 50, 75, 100].map((tick) => {
              const angle = (tick / 100) * 180 - 90;
              const rad = (angle * Math.PI) / 180;
              const x1 = 100 + 75 * Math.cos(rad);
              const y1 = 100 + 75 * Math.sin(rad);
              const x2 = 100 + 85 * Math.cos(rad);
              const y2 = 100 + 85 * Math.sin(rad);
              const labelX = 100 + 95 * Math.cos(rad);
              const labelY = 100 + 95 * Math.sin(rad);
              
              return (
                <g key={tick}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#999" strokeWidth="1" />
                  <text x={labelX} y={labelY} textAnchor="middle" dominantBaseline="middle" fontSize="10">
                    {tick}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Needle pointer */}
        <div className="needle-container" style={{ transform: `rotate(${rotationDegrees}deg)` }}>
          <div className="needle" style={{ backgroundColor: fillColor }} />
        </div>

        {/* Center circle */}
        <div className="gauge-center" style={{ backgroundColor: fillColor }}>
          <span className="value-text">{clampedValue}</span>
        </div>
      </div>

      {/* Label and description */}
      <div className="gauge-label" style={{ color: fillColor }}>
        <strong>{label}</strong>
      </div>

      <div className="gauge-description">
        <p>
          {clampedValue <= 25 && '🔴 Veldig negativ - Jeg ser utfordringer og bekymringer'}
          {clampedValue > 25 && clampedValue <= 50 && '🟠 Negativ - Vi bør addressere noen betenkeligheter'}
          {clampedValue > 50 && clampedValue <= 75 && '🟡 Positiv - Dette virker lovende'}
          {clampedValue > 75 && '🟢 Veldig positiv - Utmerket fremgang og potensial!'}
        </p>
      </div>
    </div>
  );
};

export default SentimentGauge;
