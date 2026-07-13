/*
  ╔══════════════════════════════════════════════════════════════╗
  ║           FIREBASE SETUP — PEHLE YEH KARO                  ║
  ╠══════════════════════════════════════════════════════════════╣
  ║  STEP 1 → https://console.firebase.google.com              ║
  ║  STEP 2 → "Add project" → name "PaisaTrack" → Create      ║
  ║  STEP 3 → Project Overview → "</> Web" app add karo        ║
  ║  STEP 4 → Neeche wala config copy karo aur yahan paste     ║
  ║  STEP 5 → Authentication → Sign-in method → Google → ON   ║
  ║           → Authorized domains → apna GitHub Pages URL add ║
  ║           e.g. "yourusername.github.io"                    ║
  ║  STEP 6 → Firestore Database → Create → Production mode    ║
  ║  STEP 7 → Firestore → Rules tab → neeche wali rules paste  ║
  ╚══════════════════════════════════════════════════════════════╝

  ── FIRESTORE SECURITY RULES (copy-paste) ──────────────────────
  rules_version = '2';
  service cloud.firestore {
    match /databases/{database}/documents {
      match /users/{userId}/{document=**} {
        allow read, write: if request.auth != null
                           && request.auth.uid == userId;
      }
    }
  }
  ───────────────────────────────────────────────────────────────
*/

const firebaseConfig = {
  apiKey: "AIzaSyBNNLdwrc26etO3jQqBcOeZU-BxGHsdeVU",
  authDomain: "paisatrack-c689f.firebaseapp.com",
  projectId: "paisatrack-c689f",
  storageBucket: "paisatrack-c689f.firebasestorage.app",
  messagingSenderId: "794190589417",
  appId: "1:794190589417:web:569a3261e1e9af3eeaaf78"
};

/* ── Guard: config not filled yet ── */
if (!firebaseConfig.apiKey || firebaseConfig.apiKey === 'YOUR_API_KEY') {
  document.body.innerHTML = `
    <div style="font-family:Inter,sans-serif;background:#0A0A0F;color:#F0F0FF;
      height:100dvh;display:flex;align-items:center;justify-content:center;
      padding:24px;text-align:center;">
      <div>
        <div style="font-size:3rem;margin-bottom:16px">⚙️</div>
        <h2 style="font-size:1.3rem;font-weight:800;margin-bottom:10px">Firebase Setup Baaki Hai</h2>
        <p style="color:#9898BB;font-size:0.9rem;line-height:1.6;max-width:300px">
          <b style="color:#9B59F5">firebase.js</b> file mein apna Firebase config fill karo.<br><br>
          Instructions usi file ke top mein hain.
        </p>
      </div>
    </div>`;
  throw new Error('Firebase config not set. Please update firebase.js');
}

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db   = firebase.firestore();

/* Enable offline persistence */
db.enablePersistence({ synchronizeTabs: true }).catch(err => {
  if (err.code !== 'failed-precondition' && err.code !== 'unimplemented') {
    console.warn('Offline persistence error:', err);
  }
});

/* ── Auth helpers ── */
function signInGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  return auth.signInWithPopup(provider).catch(err => {
    console.error('Sign in error:', err);
    showToast('Sign in failed. Try again.', 'error');
  });
}

function signOutUser() {
  return auth.signOut();
}
