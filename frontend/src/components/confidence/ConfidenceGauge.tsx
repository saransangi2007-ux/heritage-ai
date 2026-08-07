'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ConfidenceGaugeProps {
  value: number;
  size?: number;
  strokeWidth?: number;
}

export default function ConfidenceGauge({ value, size = 120, strokeWidth = 10 }: ConfidenceGaugeProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  useEffect(() => {
    // Animate value on mount
    const timer = setTimeout(() => {
      setCurrentValue(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  const strokeDashoffset = circumference - (currentValue / 100) * circumference;

  const getColor = (val: number) => {
    if (val >= 80) return '#4ade80'; // green-400
    if (val >= 60) return '#facc15'; // yellow-400
    if (val >= 40) return '#fb923c'; // orange-400
    return '#f87171'; // red-400
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#292524" // stone-800
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={getColor(currentValue)}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ strokeDasharray: circumference }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-mono font-bold text-sand">
          {Math.round(currentValue)}%
        </span>
      </div>
    </div>
  );
}
