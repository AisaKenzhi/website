import React from 'react';

interface ChartProps {
  type?: 'line' | 'bar' | 'pie' | 'area';
  data: { label: string; value: number }[];
  color?: string;
  height?: number;
  className?: string;
}

export const Chart: React.FC<ChartProps> = ({
  type = 'line',
  data,
  color = '#3B82F6',
  height = 200,
  className = '',
}) => {
  const maxValue = Math.max(...data.map((d) => d.value));
  const minValue = Math.min(...data.map((d) => d.value));
  const range = maxValue - minValue || 1;

  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - ((d.value - minValue) / range) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  if (type === 'bar') {
    return (
      <div className={`flex items-end space-x-1 ${className}`} style={{ height }}>
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center">
            <div
              className="w-full rounded-t transition-all hover:opacity-80"
              style={{
                height: `${(d.value / maxValue) * 100}%`,
                backgroundColor: color,
              }}
            />
            <span className="text-xs text-gray-500 mt-1 truncate w-full text-center">{d.label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} style={{ height }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        {type === 'area' && (
          <polygon
            points={`0,100 ${points} 100,100`}
            fill={color}
            fillOpacity="0.2"
          />
        )}
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="flex justify-between mt-2">
        {data.map((d, i) => (
          <span key={i} className="text-xs text-gray-500">{d.label}</span>
        ))}
      </div>
    </div>
  );
};
