
import React from 'react';
import { View } from '../types';
import { useSound } from '../hooks/useSound';

interface GuideProps {
  setView: (view: View) => void;
}

const Guide: React.FC<GuideProps> = ({ setView }) => {
  const { playSound } = useSound();

  const handleClick = () => {
    playSound('click');
    setView('modes');
  };

  return (
    <div className="p-8 bg-white rounded-2xl shadow-lg animate-fade-in">
      <h2 className="text-3xl font-bold text-sky-600 mb-6 text-center">Panduan Bermain</h2>
      <div className="space-y-6 text-lg text-gray-700">
        <div className="p-4 bg-green-100 rounded-lg">
          <h3 className="font-bold text-green-800">🌿 Produsen</h3>
          <p>Mereka adalah tumbuhan, seperti rumput dan padi. Mereka membuat makanan sendiri dari sinar matahari. Mereka adalah awal dari semua rantai makanan!</p>
        </div>
        <div className="p-4 bg-orange-100 rounded-lg">
          <h3 className="font-bold text-orange-800">🐰 Konsumen</h3>
          <p>Mereka adalah hewan yang memakan makhluk lain. Ada Konsumen I (makan produsen), Konsumen II (makan Konsumen I), dan seterusnya.</p>
        </div>
        <div className="p-4 bg-yellow-100 rounded-lg">
          <h3 className="font-bold text-yellow-800">🍄 Pengurai</h3>
          <p>Mereka adalah jamur dan bakteri. Mereka menguraikan makhluk yang sudah mati dan mengembalikan nutrisinya ke tanah, membantu produsen tumbuh.</p>
        </div>
        <div className="p-4 bg-blue-100 rounded-lg">
          <h3 className="font-bold text-blue-800">➡️ Arah Panah</h3>
          <p>Dalam rantai makanan, panah selalu menunjuk dari yang dimakan ke yang memakan. Contoh: <strong>Rumput → Kelinci → Ular</strong>. Ini artinya energi berpindah dari rumput ke kelinci, lalu ke ular.</p>
        </div>
      </div>
       <div className="mt-8 text-center">
         <button
          onClick={handleClick}
          className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 transition-transform hover:scale-105"
        >
          Siap Bermain!
        </button>
      </div>
    </div>
  );
};

export default Guide;
