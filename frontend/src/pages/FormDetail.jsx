import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const dummyFormDetail = {
  1: {
    title: "Survey Kepuasan Kakak kakak sekalian",
    description: "Kak sorry ya aku overproud, bangga banget bisa bikin ginian soalnya huhuu...",
    questions: [
      { id: 1, text: "Seberapa puas Kakak dengan web aku?", type: "multiple_choice", options: ["Sangat Puas", "Sangat Puas banget", "Sangat Puas BANGET", "FIX WEBDEV"] },
      { id: 2, text: "yay or nay nich?", type: "short_answer" },
    ]
  },
  2: {
    title: "Cie kakak liatin webnya aku",
    description: "Nama kakak yang liatin siapa sii",
    questions: [
      { id: 1, text: "Nama lengkap kamu?", type: "short_answer" },
      { id: 2, text: "Tebak girlgroup favorite aku siapa", type: "multiple_choice", options: ["NEWJEANS", "yang atas", "yang paling atas"] },
    ]
  },
  3: {
    title: "Feedback Kakak untuk aku",
    description: "Berikan pendapat kakak tentang web gueh",
    questions: [
      { id: 1, text: "Fitur apa yang paling kakak sukak?", type: "short_answer" },
      { id: 2, text: "Kakak ik/si", type: "multiple_choice", options: ["ik", "si", "kki"] },
    ]
  }
};

const FormDetail = () => {
  const { id } = useParams();
  const form = dummyFormDetail[id];

  if (!form) return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-500 text-xl">Form tidak ditemukan</p>
      </div>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-8">
        <h1 className="text-2xl font-bold">{form.title}</h1>
        <p className="text-gray-500 mt-2 mb-6">{form.description}</p>
        <div className="flex flex-col gap-4">
          {form.questions.map((q) => (
            <div key={q.id} className="border rounded-xl p-5 bg-white">
              <p className="font-medium mb-3">{q.text}</p>
              {q.type === 'short_answer' && (
                <input disabled placeholder="Jawaban singkat..." className="border w-full rounded px-3 py-2 bg-gray-50" />
              )}
              {q.type === 'multiple_choice' && (
                <div className="flex flex-col gap-2">
                  {q.options.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" disabled /> {opt}
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FormDetail;