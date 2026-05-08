import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TourCard } from './components/TourCard';
import { BookingModal } from './components/BookingModal';
import { AIAssistant } from './components/AIAssistant';
import { Footer } from './components/Footer';
import { Tour } from './types';
import { db, auth, signInWithGoogle } from './firebase';
import { collection, getDocs, addDoc, query, limit, getDocFromServer, doc } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { motion } from 'motion/react';
import { Sparkles, Compass, Search } from 'lucide-react';

const SAMPLE_TOURS: Omit<Tour, 'id'>[] = [
  {
    title: "Samarqand - Buyuk Ipak Yo'li",
    description: "Registon maydoni, Go'ri Amir va Shoxi Zinda ansambllari bo'ylab unutilmas sayohat. Tarixiy obidalar va milliy taomlar uyg'unligi.",
    price: 150,
    duration: "3 kun",
    image: "https://images.unsplash.com/photo-1528154291023-a6525fabe5b4?auto=format&fit=crop&q=80&w=1000",
    location: "Samarqand, O'zbekiston",
    category: "Madaniyat"
  },
  {
    title: "Turkiya - Antaliya Sohili",
    description: "O'rta yer dengizi sohilida hordiq chiqarish. All-inclusive xizmatlar, moviy suvlar va qadimiy Efes shahriga ekskursiya.",
    price: 850,
    duration: "7 kun",
    image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80&w=1000",
    location: "Antaliya, Turkiya",
    category: "Dam olish"
  },
  {
    title: "Dubay - Kelajak Shahri",
    description: "Burj Xalifa, Dubay Mall va cho'l safari. Zamonaviy arxitektura va hashamatli hayot tarzi bilan tanishish.",
    price: 1200,
    duration: "5 kun",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1000",
    location: "Dubay, BAA",
    category: "Sarguzasht"
  },
  {
    title: "Bali - Tropik Jannat",
    description: "Guruch dalalari, qadimiy ibodatxonalar va serfing. Ruh va tana uchun haqiqiy dam olish maskani.",
    price: 1500,
    duration: "10 kun",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1000",
    location: "Bali, Indoneziya",
    category: "Ekzotika"
  },
  {
    title: "Xiva - Ochiq Osmon Ostidagi Muzey",
    description: "Ichan Qal'a bo'ylab sayohat. Qadimiy devorlar orasida o'zingizni o'rta asrlarda his qiling.",
    price: 120,
    duration: "2 kun",
    image: "https://images.unsplash.com/photo-1628154291023-a6525fabe5b4?auto=format&fit=crop&q=80&w=1000",
    location: "Xiva, O'zbekiston",
    category: "Tarix"
  },
  {
    title: "Shveytsariya - Alp Tog'lari",
    description: "Tog' chang'isi, toza havo va shokolad fabrikalari. Tabiatning eng go'zal manzaralaridan bahramand bo'ling.",
    price: 2200,
    duration: "6 kun",
    image: "https://images.unsplash.com/photo-1531219572328-a0171b4448a3?auto=format&fit=crop&q=80&w=1000",
    location: "Alp tog'lari, Shveytsariya",
    category: "Tabiat"
  }
];

export default function App() {
  const [user] = useAuthState(auth);
  const [tours, setTours] = useState<Tour[]>([]);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Barchasi');

  useEffect(() => {
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    };
    testConnection();

    const fetchTours = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'tours'));
        if (querySnapshot.empty) {
          // Add sample tours if collection is empty
          const addedTours: Tour[] = [];
          for (const tourData of SAMPLE_TOURS) {
            const docRef = await addDoc(collection(db, 'tours'), tourData);
            addedTours.push({ id: docRef.id, ...tourData });
          }
          setTours(addedTours);
        } else {
          const fetchedTours = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Tour[];
          setTours(fetchedTours);
        }
      } catch (error) {
        console.error('Error fetching tours:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  const handleBookClick = (tour: Tour) => {
    if (!user) {
      signInWithGoogle();
    } else {
      setSelectedTour(tour);
    }
  };

  const categories = ['Barchasi', ...Array.from(new Set(tours.map(t => t.category)))];
  const filteredTours = filter === 'Barchasi' ? tours : tours.filter(t => t.category === filter);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <Hero />

      <main className="max-w-7xl mx-auto px-6 py-32" id="tours">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-widest mb-4">
              <Compass className="w-4 h-4" />
              Siz uchun maxsus
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 mb-6">
              Eng sara sayohat <br />
              yo'nalishlari
            </h2>
            <p className="text-zinc-500 leading-relaxed">
              Biz sizga dunyoning eng go'zal burchaklariga unutilmas sayohatlarni taklif etamiz. 
              Har bir tur mutaxassislarimiz tomonidan sinchkovlik bilan tayyorlangan.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  filter === cat
                    ? 'bg-zinc-900 text-white shadow-lg shadow-zinc-200'
                    : 'bg-zinc-50 text-zinc-500 hover:bg-zinc-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[500px] bg-zinc-50 rounded-[32px] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TourCard tour={tour} onBook={handleBookClick} />
              </motion.div>
            ))}
          </div>
        )}

        {filteredTours.length === 0 && !loading && (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-zinc-300" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-2">Turlar topilmadi</h3>
            <p className="text-zinc-500">Boshqa kategoriya tanlab ko'ring.</p>
          </div>
        )}
      </main>

      <section className="bg-zinc-50 py-32" id="about">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-50" />
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1000"
                alt="Traveler"
                className="relative z-10 rounded-[48px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 p-8 bg-white rounded-3xl shadow-xl z-20 max-w-[240px]">
                <div className="flex items-center gap-2 text-emerald-600 mb-2">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Premium</span>
                </div>
                <p className="text-sm font-bold text-zinc-900 leading-tight">
                  10 yillik tajriba va minglab mamnun mijozlar
                </p>
              </div>
            </div>

            <div>
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest mb-4 block">
                Nega bizni tanlashadi?
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 mb-8 leading-tight">
                Biz sayohatni <br />
                <span className="text-emerald-600 italic font-serif font-light">san'at</span> darajasiga ko'taramiz
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-zinc-100 flex items-center justify-center flex-shrink-0">
                    <Compass className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-zinc-900 mb-2">Eksklyuziv yo'nalishlar</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Boshqa hech qayerda topilmaydigan maxsus marshrutlar va yashirin go'zal maskanlar.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-zinc-100 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-zinc-900 mb-2">Shaxsiy yondashuv</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Har bir mijozning xohish-istaklaridan kelib chiqqan holda individual turlar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
      />
      <AIAssistant />
      <Footer />
    </div>
  );
}
