import { useEffect } from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

// Register chart.js components; this is required to avoid registration errors
Chart.register(ArcElement, Tooltip, Legend);

/**
 * Renders a pie chart summarising flight punctuality metrics.
 * Accepts an object with `onTimePercentage` and `delayedPercentage` properties.
 */
export default function MetricsChart({ metrics }) {
  if (!metrics) {
    return null;
  }
  const data = {
    labels: ['On Time', 'Delayed'],
    datasets: [
      {
        label: '% of flights',
        data: [parseFloat(metrics.onTimePercentage), parseFloat(metrics.delayedPercentage)],
        backgroundColor: ['#4CAF50', '#F44336'],
        borderColor: ['#4CAF50', '#F44336'],
        borderWidth: 1
      }
    ]
  };
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      },
      tooltip: {
        callbacks: {
          label: context => `${context.label}: ${context.parsed}%`
        }
      }
    }
  };
  return (
    <div style={{ width: '300px', margin: '1rem auto' }}>
      <Pie data={data} options={options} />
    </div>
  );
}