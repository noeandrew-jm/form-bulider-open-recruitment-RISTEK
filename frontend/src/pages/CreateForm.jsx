import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Input from '../components/Input';
import Button from '../components/Button';
import api from '../services/api';

const CreateForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return setError('Judul tidak boleh kosong');
    setLoading(true);
    try {
      const res = await api.post('/forms', { title, description });
      navigate(`/forms/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Gagal membuat form');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Buat Form Baru</h1>
        {error && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border p-6 flex flex-col gap-4">
          <Input
            label="Judul Form"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="contoh: Survey Kepuasan Pelanggan"
          />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Deskripsi (opsional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan tujuan form ini..."
              rows={3}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
          <div className="flex gap-3">
            <Button type="submit">{loading ? 'Menyimpan...' : 'Buat Form'}</Button>
            <Button variant="secondary" onClick={() => navigate('/')}>Batal</Button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default CreateForm;