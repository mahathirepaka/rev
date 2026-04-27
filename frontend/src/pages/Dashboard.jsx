import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import api from '../api/client';

const labels = {
  calories: 'Calories',
  protein: 'Protein (g)',
  iron: 'Iron (mg)',
  calcium: 'Calcium (mg)',
  vitaminA: 'Vitamin A (mcg)',
  vitaminC: 'Vitamin C (mg)'
};

export default function Dashboard() {
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/analysis');
      setAnalysis(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <div className="page-state"><RefreshCw className="spin" /> Loading analysis...</div>;

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Health Dashboard</h1>
          <p>Seven-day nutrient intake compared with recommended targets.</p>
        </div>
        <button className="secondary" onClick={load}><RefreshCw size={17} /> Refresh</button>
      </div>
      {error && <p className="error">{error}</p>}
      {analysis && (
        <>
          <div className="metric-grid">
            {Object.keys(analysis.recommended).map((key) => {
              const consumed = analysis.totals[key] || 0;
              const target = analysis.recommended[key] || 1;
              const percent = Math.min(100, Math.round((consumed / target) * 100));
              return (
                <article className="metric-card" key={key}>
                  <span>{labels[key]}</span>
                  <strong>{consumed} / {target}</strong>
                  <div className="progress"><i style={{ width: `${percent}%` }} /></div>
                  <small>{percent}% of target</small>
                </article>
              );
            })}
          </div>
          <div className="section-title">
            <h2>Deficit Alerts</h2>
          </div>
          {analysis.deficits.length === 0 ? (
            <div className="success-box"><CheckCircle2 /> No major nutrient deficits detected from recent entries.</div>
          ) : (
            <div className="alert-list">
              {analysis.deficits.map((item) => (
                <article className={`alert-card ${item.severity}`} key={item.nutrient}>
                  <AlertTriangle />
                  <div>
                    <strong>{labels[item.nutrient] || item.nutrient}</strong>
                    <p>{item.message}</p>
                    <small>{item.consumed} consumed of {item.recommended} recommended</small>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

