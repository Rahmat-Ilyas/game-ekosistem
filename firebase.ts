import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Konfigurasi Firebase Anda
// PENTING: Sebaiknya simpan ini di environment variables (.env file)
const firebaseConfig = {
  apiKey: 'AIzaSyD6--ot5pyUpmhlLYqK8sPWhFKE8UVXRhE',
  authDomain: 'game-ekosistem.firebaseapp.com',
  projectId: 'game-ekosistem',
  storageBucket: 'game-ekosistem.appspot.com',
  messagingSenderId: '551001757867',
  appId: '1:551001757867:web:f754ea81b8641072cfffee',
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Ekspor service yang akan digunakan
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
