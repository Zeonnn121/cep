import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { countByAgeGroups, countByField, defaultAgeBins } from '../utils/dataProcessing';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const palette = [
  '#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#f97316', '#22c55e', '#3b82f6', '#f43f5e',
];

function toDataset(labels, counts, label) {
  const bg = labels.map((_, i) => palette[i % palette.length]);
  return {
    labels,
    datasets: [
      {
        label,
        data: counts,
        backgroundColor: bg,
        borderWidth: 1,
      },
    ],
  };
}

export default function Dashboard({ rows, mapping }) {
  const { labels: genderLabels, counts: genderCounts } = countByField(rows, mapping.gender);
  const { labels: typeLabels, counts: typeCounts } = countByField(rows, mapping.type);
  const { labels: ageLabels, counts: ageCounts } = countByAgeGroups(rows, mapping.age, defaultAgeBins);
  
  const { labels: custom1Labels, counts: custom1Counts } = countByField(rows, mapping.custom1);
  const { labels: custom2Labels, counts: custom2Counts } = countByField(rows, mapping.custom2);
  const { labels: custom3Labels, counts: custom3Counts } = countByField(rows, mapping.custom3);

  const total = rows.length;
  
  // Friendly names for chart titles
  const getChartTitle = (field) => {
    if (field === mapping.type) return 'Type of Violence Experienced';
    if (field === mapping.age) return 'Age Group';
    if (field === mapping.gender) return 'Gender';
    return field; // Use column name for custom fields
  };

  return (
    <div className="dashboard">
      <div className="summary">
        <h2>Cases Dashboard</h2>
        <div className="stat">Total records: <strong>{total}</strong></div>
      </div>

      <div className="grid">
        {mapping.age && (
          <div className="card">
            <h3>Age Group</h3>
            <Bar
              data={toDataset(ageLabels, ageCounts, 'Age Group')}
              options={{ 
                plugins: { 
                  legend: { display: false },
                  tooltip: {
                    enabled: true,
                    callbacks: {
                      title: function(context) {
                        return context[0].label;
                      }
                    }
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true
                  }
                }
              }}
            />
          </div>
        )}

        {mapping.gender && (
          <div className="card">
            <h3>Gender</h3>
            <Pie data={toDataset(genderLabels, genderCounts, 'Gender')} />
          </div>
        )}

        {mapping.type && (
          <div className="card">
            <h3>Type of Violence Experienced</h3>
            <Bar
              data={toDataset(typeLabels, typeCounts, 'Type of Violence')}
              options={{
                responsive: true,
                maintainAspectRatio: true,
                plugins: { 
                  legend: { display: false }, 
                  title: { display: false },
                  tooltip: {
                    enabled: true,
                    callbacks: {
                      title: function(context) {
                        return context[0].label;
                      }
                    }
                  }
                },
                scales: { 
                  x: { 
                    ticks: { 
                      display: false  // Hide x-axis labels to prevent overlap
                    },
                    grid: {
                      display: false
                    }
                  },
                  y: {
                    beginAtZero: true
                  }
                },
              }}
            />
          </div>
        )}

        {mapping.custom1 && (
          <div className="card">
            <h3>{getChartTitle(mapping.custom1)}</h3>
            <Pie data={toDataset(custom1Labels, custom1Counts, mapping.custom1)} />
          </div>
        )}

        {mapping.custom2 && (
          <div className="card">
            <h3>{getChartTitle(mapping.custom2)}</h3>
            <Bar
              data={toDataset(custom2Labels, custom2Counts, mapping.custom2)}
              options={{
                responsive: true,
                maintainAspectRatio: true,
                plugins: { 
                  legend: { display: false },
                  tooltip: {
                    enabled: true,
                    callbacks: {
                      title: function(context) {
                        return context[0].label;
                      }
                    }
                  }
                },
                scales: { 
                  x: { 
                    ticks: { 
                      display: false  // Hide labels to prevent overlap
                    },
                    grid: {
                      display: false
                    }
                  },
                  y: {
                    beginAtZero: true
                  }
                },
              }}
            />
          </div>
        )}

        {mapping.custom3 && (
          <div className="card">
            <h3>{getChartTitle(mapping.custom3)}</h3>
            <Pie data={toDataset(custom3Labels, custom3Counts, mapping.custom3)} />
          </div>
        )}
      </div>
    </div>
  );
}
