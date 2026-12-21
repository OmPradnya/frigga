import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api/expenses';
const CATEGORIES = ['Food', 'Transport', 'Bills', 'Other'];

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food' });
  const [filterCat, setFilterCat] = useState('All');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => (Array.isArray(data) ? setItems(data) : setError(data.error || 'Failed to load expenses')))
      .catch(() => setError('Could not connect to server'));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, amount: Number(form.amount) }),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || 'Failed to add expense');
      setItems((prev) => [data, ...prev]);
      setForm({ title: '', amount: '', category: 'Food' });
    } catch {
      setError('Could not connect to server');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) return setError(data.error || 'Failed to delete expense');
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch {
      setError('Could not connect to server');
    }
  };

  const query = search.trim().toLowerCase();
  const filtered = items.filter(
    (item) => (filterCat === 'All' || item.category === filterCat) && (!query || item.title.toLowerCase().includes(query))
  );
  const total = filtered.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <main style={{ maxWidth: 560, margin: '40px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
        <h1 style={{ margin: 0, fontSize: 24 }}>Expense Tracker</h1>
        <strong style={{ fontSize: 20 }}>Total: ₹{total.toFixed(2)}</strong>
      </header>

      {error && (
        <div role="alert" style={{ background: '#fee2e2', color: '#991b1b', padding: '10px 12px', borderRadius: 6, marginBottom: 16 }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 110px 120px auto', gap: 8, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={{ padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 6 }}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          style={{ padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 6 }}
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          style={{ padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 6 }}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button type="submit" style={{ padding: '8px 14px', background: '#111827', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          Add
        </button>
      </form>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: '1px solid #d1d5db',
                background: filterCat === cat ? '#111827' : 'transparent',
                color: filterCat === cat ? '#fff' : 'inherit',
                cursor: 'pointer',
                fontSize: 13,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '6px 10px', border: '1px solid #d1d5db', borderRadius: 6, minWidth: 150 }}
        />
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
        {filtered.map((item) => (
          <li key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: 6 }}>
            <div>
              <div>
                <strong>{item.title}</strong>
                <span style={{ marginLeft: 8, fontSize: 12, color: '#6b7280' }}>{item.category}</span>
              </div>
              <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
                {new Date(item.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span>₹{Number(item.amount).toFixed(2)}</span>
              <button onClick={() => handleDelete(item._id)} style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer' }}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
