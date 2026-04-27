import { useEffect, useState } from 'react';
import { Pencil, Plus, RefreshCw, Save, Trash2, X } from 'lucide-react';
import api from '../api/client';

const blankFood = { name: '', calories: 0, protein: 0, iron: 0, calcium: 0, vitaminA: 0, vitaminC: 0 };
const blankRecommendation = { nutrient: '', message: '', severity: 'medium' };

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [foods, setFoods] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [foodForm, setFoodForm] = useState(blankFood);
  const [recForm, setRecForm] = useState(blankRecommendation);
  const [editingFoodId, setEditingFoodId] = useState(null);
  const [editingRecId, setEditingRecId] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    setError('');
    try {
      const [usersRes, foodsRes, recsRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/foods'),
        api.get('/admin/recommendations')
      ]);
      setUsers(usersRes.data);
      setFoods(foodsRes.data);
      setRecommendations(recsRes.data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveFood = async (event) => {
    event.preventDefault();
    if (!foodForm.name.trim()) {
      setError('Food name is required.');
      return;
    }
    try {
      const payload = numericFood(foodForm);
      if (editingFoodId) {
        await api.put(`/admin/foods/${editingFoodId}`, payload);
      } else {
        await api.post('/admin/foods', payload);
      }
      setFoodForm(blankFood);
      setEditingFoodId(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const saveRecommendation = async (event) => {
    event.preventDefault();
    if (!recForm.nutrient.trim() || !recForm.message.trim()) {
      setError('Nutrient and recommendation message are required.');
      return;
    }
    try {
      if (editingRecId) {
        await api.put(`/admin/recommendations/${editingRecId}`, recForm);
      } else {
        await api.post('/admin/recommendations', recForm);
      }
      setRecForm(blankRecommendation);
      setEditingRecId(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const editFood = (food) => {
    setEditingFoodId(food.id);
    setFoodForm(food);
  };

  const editRecommendation = (recommendation) => {
    setEditingRecId(recommendation.id);
    setRecForm(recommendation);
  };

  const remove = async (url) => {
    try {
      await api.delete(url);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Admin Console</h1>
          <p>Manage nutritional data, dietary advice, and user health summaries.</p>
        </div>
        <button className="secondary" onClick={load}><RefreshCw size={17} /> Refresh</button>
      </div>
      {error && <p className="error">{error}</p>}

      <div className="admin-layout">
        <form className="panel" onSubmit={saveFood}>
          <h2>{editingFoodId ? 'Edit Food' : 'Add Food'}</h2>
          <label>Name <input value={foodForm.name} onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })} /></label>
          <div className="form-grid">
            {['calories', 'protein', 'iron', 'calcium', 'vitaminA', 'vitaminC'].map((field) => (
              <label key={field}>{field}
                <input type="number" min="0" step="0.1" value={foodForm[field]} onChange={(e) => setFoodForm({ ...foodForm, [field]: e.target.value })} />
              </label>
            ))}
          </div>
          <div className="button-row">
            <button className="primary"><Save size={17} /> Save</button>
            {editingFoodId && <button type="button" className="secondary" onClick={() => { setEditingFoodId(null); setFoodForm(blankFood); }}><X size={17} /> Cancel</button>}
          </div>
        </form>

        <form className="panel" onSubmit={saveRecommendation}>
          <h2>{editingRecId ? 'Edit Recommendation' : 'Add Recommendation'}</h2>
          <label>Nutrient <input value={recForm.nutrient} onChange={(e) => setRecForm({ ...recForm, nutrient: e.target.value })} /></label>
          <label>Severity
            <select value={recForm.severity} onChange={(e) => setRecForm({ ...recForm, severity: e.target.value })}>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
          </label>
          <label>Message <textarea rows="4" value={recForm.message} onChange={(e) => setRecForm({ ...recForm, message: e.target.value })} /></label>
          <div className="button-row">
            <button className="primary"><Plus size={17} /> Save</button>
            {editingRecId && <button type="button" className="secondary" onClick={() => { setEditingRecId(null); setRecForm(blankRecommendation); }}><X size={17} /> Cancel</button>}
          </div>
        </form>
      </div>

      <div className="section-title"><h2>Food Data</h2></div>
      <AdminTable columns={['name', 'calories', 'protein', 'iron', 'calcium', 'vitaminA', 'vitaminC']} rows={foods} onEdit={editFood} onDelete={(row) => remove(`/admin/foods/${row.id}`)} />

      <div className="section-title"><h2>Recommendations</h2></div>
      <AdminTable columns={['nutrient', 'severity', 'message']} rows={recommendations} onEdit={editRecommendation} onDelete={(row) => remove(`/admin/recommendations/${row.id}`)} />

      <div className="section-title"><h2>User Health Data</h2></div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Age</th><th>Role</th><th>Protein</th><th>Iron</th><th>Calcium</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td><td>{user.email}</td><td>{user.age}</td><td>{user.role}</td>
                <td>{user.sevenDayTotals?.protein || 0}</td><td>{user.sevenDayTotals?.iron || 0}</td><td>{user.sevenDayTotals?.calcium || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AdminTable({ columns, rows, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{columns.map((col) => <th key={col}>{col}</th>)}<th>Actions</th></tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => <td key={col}>{row[col]}</td>)}
              <td className="actions">
                <button className="icon-button" onClick={() => onEdit(row)} title="Edit"><Pencil size={16} /></button>
                <button className="icon-button danger" onClick={() => onDelete(row)} title="Delete"><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function numericFood(food) {
  return {
    ...food,
    calories: Number(food.calories),
    protein: Number(food.protein),
    iron: Number(food.iron),
    calcium: Number(food.calcium),
    vitaminA: Number(food.vitaminA),
    vitaminC: Number(food.vitaminC)
  };
}

