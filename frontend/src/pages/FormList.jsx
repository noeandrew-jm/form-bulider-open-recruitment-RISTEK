import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import api from '../services/api';

const FormList = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchForms = useCallback(async () => {
    try {
      const res = await api.get('/forms');
      setForms(res.data);
    } catch (_err) {
      console.error(_err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchForms();
  }, [navigate, fetchForms]);

  const handleDelete = async (id, e) => {
    e.preventDefault();
    if (!confirm('Yakin mau hapus form ini?')) return;
    try {
      await api.delete(`/forms/${id}`);
      setForms(forms.filter(f => f.id !== id));
    } catch (_err) {
      alert('Gagal menghapus form');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Daftar Form Saya</h1>
          <Button onClick={() => navigate('/forms/create')}>+ Buat Form Baru</Button>
        </div>

        {loading ? (
          <p className="text-center text-gray-500 py-12">Loading...</p>
        ) : forms.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Belum ada form.</p>
            <p className="text-gray-400 mt-2">Klik "Buat Form Baru" untuk mulai!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {forms.map((form) => (
              <Link key={form.id} to={`/forms/${form.id}`}>
                <div className="border rounded-xl p-5 hover:shadow-md transition cursor-pointer bg-white relative group">
                  <h2 className="font-semibold text-lg">{form.title}</h2>
                  <p className="text-gray-500 text-sm mt-1">{form.description}</p>
                  <p className="text-gray-400 text-xs mt-3">
                    {new Date(form.created_at).toLocaleDateString('id-ID')}
                  </p>
                  <span className={`absolute top-3 right-3 text-xs px-2 py-1 rounded-full ${
                    form.status === 'published'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {form.status}
                  </span>
                  <button
                    onClick={(e) => handleDelete(form.id, e)}
                    className="absolute bottom-3 right-3 text-red-400 hover:text-red-600 text-xs opacity-0 group-hover:opacity-100 transition"
                  >
                    Hapus
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default FormList;