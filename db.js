'use strict';

const DB_NAME = 'paisatrack_db';
const DB_VER  = 1;
const S_TXN   = 'transactions';
const S_CFG   = 'settings';

function openDB() {
  return new Promise((res, rej) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(S_TXN)) {
        const s = db.createObjectStore(S_TXN, { keyPath: 'id', autoIncrement: true });
        s.createIndex('date',     'date',     { unique: false });
        s.createIndex('type',     'type',     { unique: false });
        s.createIndex('category', 'category', { unique: false });
      }
      if (!db.objectStoreNames.contains(S_CFG)) {
        db.createObjectStore(S_CFG, { keyPath: 'key' });
      }
    };
    req.onsuccess = e => res(e.target.result);
    req.onerror   = () => rej(req.error);
  });
}

async function db_addTxn(txn) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t   = db.transaction(S_TXN, 'readwrite');
    const req = t.objectStore(S_TXN).add({ ...txn, ts: Date.now() });
    req.onsuccess = () => res(req.result);
    req.onerror   = () => rej(req.error);
  });
}

async function db_getAllTxns() {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t   = db.transaction(S_TXN, 'readonly');
    const req = t.objectStore(S_TXN).getAll();
    req.onsuccess = () => {
      const sorted = req.result.sort((a, b) =>
        (new Date(b.date) - new Date(a.date)) || (b.ts - a.ts)
      );
      res(sorted);
    };
    req.onerror = () => rej(req.error);
  });
}

async function db_updateTxn(txn) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t   = db.transaction(S_TXN, 'readwrite');
    const req = t.objectStore(S_TXN).put(txn);
    req.onsuccess = () => res();
    req.onerror   = () => rej(req.error);
  });
}

async function db_deleteTxn(id) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t   = db.transaction(S_TXN, 'readwrite');
    const req = t.objectStore(S_TXN).delete(id);
    req.onsuccess = () => res();
    req.onerror   = () => rej(req.error);
  });
}

async function db_clearTxns() {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t   = db.transaction(S_TXN, 'readwrite');
    const req = t.objectStore(S_TXN).clear();
    req.onsuccess = () => res();
    req.onerror   = () => rej(req.error);
  });
}

async function db_get(key) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t   = db.transaction(S_CFG, 'readonly');
    const req = t.objectStore(S_CFG).get(key);
    req.onsuccess = () => res(req.result ? req.result.value : null);
    req.onerror   = () => rej(req.error);
  });
}

async function db_set(key, value) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const t   = db.transaction(S_CFG, 'readwrite');
    const req = t.objectStore(S_CFG).put({ key, value });
    req.onsuccess = () => res();
    req.onerror   = () => rej(req.error);
  });
}
