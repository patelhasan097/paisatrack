'use strict';

/* ── Firestore path helper ── */
function userRef() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Not authenticated');
  return db.collection('users').doc(uid);
}

/* ══════════════════════════════════════
   TRANSACTIONS
══════════════════════════════════════ */
async function db_addTxn(txn) {
  const ref = await userRef().collection('transactions').add({
    ...txn,
    ts: Date.now()
  });
  return ref.id;
}

async function db_getAllTxns() {
  const snap = await userRef()
    .collection('transactions')
    .orderBy('date', 'desc')
    .get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

async function db_updateTxn(id, data) {
  return userRef().collection('transactions').doc(id).update(data);
}

async function db_deleteTxn(id) {
  return userRef().collection('transactions').doc(id).delete();
}

async function db_clearTxns() {
  const snap = await userRef().collection('transactions').get();
  const batch = db.batch();
  snap.docs.forEach(d => batch.delete(d.ref));
  return batch.commit();
}

/* ══════════════════════════════════════
   SETTINGS
══════════════════════════════════════ */
async function db_getSetting(key) {
  const doc = await userRef().collection('settings').doc(key).get();
  return doc.exists ? doc.data().value : null;
}

async function db_setSetting(key, value) {
  return userRef().collection('settings').doc(key).set({ value });
}

/* ══════════════════════════════════════
   BUDGETS
══════════════════════════════════════ */
async function db_getBudgets() {
  const snap = await userRef().collection('budgets').get();
  const out  = {};
  snap.docs.forEach(d => { out[d.id] = d.data().limit; });
  return out;
}

async function db_setBudget(category, limit) {
  if (!limit || limit <= 0) {
    return userRef().collection('budgets').doc(category).delete();
  }
  return userRef().collection('budgets').doc(category).set({ limit: Number(limit) });
}

/* ══════════════════════════════════════
   RECURRING TRANSACTIONS
══════════════════════════════════════ */
async function db_getRecurring() {
  const snap = await userRef().collection('recurring').where('active', '==', true).get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

async function db_addRecurring(data) {
  const ref = await userRef().collection('recurring').add({ ...data, active: true });
  return ref.id;
}

async function db_updateRecurring(id, data) {
  return userRef().collection('recurring').doc(id).update(data);
}

async function db_deleteRecurring(id) {
  return userRef().collection('recurring').doc(id).update({ active: false });
}

/* ══════════════════════════════════════
   PROFILE
══════════════════════════════════════ */
async function db_saveProfile(profile) {
  return userRef().set({ ...profile, updatedAt: Date.now() }, { merge: true });
}

async function db_getProfile() {
  const doc = await userRef().get();
  return doc.exists ? doc.data() : null;
}
