import { useEffect, useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import api from '../api/client';

export default function Intake() {
  const [foods, setFoods] = useState([]);
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({ foodItemId: '', servings: 1, entryDate: new Date().toISOString().slice(0, 10) });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [foodsResponse, entriesResponse] = await Promise.all([api.get('/foods'), api.get('/intake')]);
      setFoods(foodsResponse.data);
      setEntries(entriesResponse.data);
      if (!form.foodItemId && foodsResponse.data.length) {
        setForm((current) => ({ ...current, foodItemId: foodsResponse.data[0].id }));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.foodItemId || Number(form.servings) <= 0) {
      setError('Choose a food and enter servings greater than zero.');
      return;
    }
    try {
      await api.post('/intake', {
        foodItemId: Number(form.foodItemId),
        servings: Number(form.servings),
        entryDate: form.entryDate
      });
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Diet Intake</h1>
          <p>Add foods eaten by date. Each serving uses the nutrient values stored by admin.</p>
        </div>
        <button className="secondary" onClick={load}><RefreshCw size={17} /> Reload</button>
      </div>
      {error && <p className="error">{error}</p>}
      <form className="panel intake-form" onSubmit={submit}>
        <label>Food
          <select value={form.foodItemId} onChange={(e) => setForm({ ...form, foodItemId: e.target.value })}>
            {foods.map((food) => <option value={food.id} key={food.id}>{food.name}</option>)}
          </select>
        </label>
        <label>Servings
          <input type="number" min="0.1" step="0.1" value={form.servings} onChange={(e) => setForm({ ...form, servings: e.target.value })} />
        </label>
        <label>Date
          <input type="date" value={form.entryDate} onChange={(e) => setForm({ ...form, entryDate: e.target.value })} />
        </label>
        <button className="primary"><Plus size={17} /> Add</button>
      </form>
      <div className="section-title"><h2>Recent Entries</h2></div>
      {loading ? <div className="page-state">Loading...</div> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Food</th><th>Servings</th></tr></thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id}><td>{entry.entryDate}</td><td>{entry.foodName}</td><td>{entry.servings}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

