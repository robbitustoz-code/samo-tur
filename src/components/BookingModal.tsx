import React, { useState } from 'react';
import { Tour } from '../types';
import { formatCurrency } from '../utils';
import { X, Calendar, User, Mail, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface BookingModalProps {
  tour: Tour | null;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ tour, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!tour) return null;

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        userId: auth.currentUser.uid,
        tourId: tour.id,
        tourTitle: tour.title,
        userName: auth.currentUser.displayName || 'Anonymous',
        userEmail: auth.currentUser.email || 'No email',
        date: new Date().toISOString(),
        status: 'pending',
        totalPrice: tour.price,
        createdAt: serverTimestamp(),
      });
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
      }, 2000);
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Bron qilishda xatolik yuz berdi. Iltimos qaytadan urinib ko\'ring.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-[32px] overflow-hidden shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-zinc-900 transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {isSuccess ? (
            <div className="p-12 text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </div>
              <h3 className="text-3xl font-bold text-zinc-900 mb-4">Muvaffaqiyatli!</h3>
              <p className="text-zinc-600">
                Sizning broningiz qabul qilindi. Tez orada operatorimiz siz bilan bog'lanadi.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="p-10">
              <div className="mb-8">
                <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest mb-2 block">
                  Bron qilish
                </span>
                <h3 className="text-3xl font-bold text-zinc-900 leading-tight">
                  {tour.title}
                </h3>
              </div>

              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-zinc-200">
                    <User className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Mijoz</div>
                    <div className="text-sm font-semibold text-zinc-900">{auth.currentUser?.displayName}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-zinc-200">
                    <Mail className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Email</div>
                    <div className="text-sm font-semibold text-zinc-900">{auth.currentUser?.email}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="text-emerald-700 font-bold">Jami summa</div>
                  <div className="text-2xl font-black text-emerald-700">{formatCurrency(tour.price)}</div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-zinc-900 text-white rounded-2xl text-lg font-bold hover:bg-zinc-800 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-zinc-200"
              >
                {isSubmitting ? 'Yuborilmoqda...' : 'Tasdiqlash'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
