const DB_NAME = 'reveal-db';
const STORE = 'app-state';
const KEY = 'state';
const VERSION = 1;
export class StorageService {
  constructor(){ this.dbPromise = new Promise((resolve,reject)=>{ const req=indexedDB.open(DB_NAME,VERSION); req.onupgradeneeded=()=>{ if(!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE); }; req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error); }); }
  async load(){ const db=await this.dbPromise; return new Promise((resolve,reject)=>{ const req=db.transaction(STORE,'readonly').objectStore(STORE).get(KEY); req.onsuccess=()=>resolve(req.result??null); req.onerror=()=>reject(req.error); }); }
  async save(state){ const db=await this.dbPromise; return new Promise((resolve,reject)=>{ const tx=db.transaction(STORE,'readwrite'); tx.objectStore(STORE).put(state,KEY); tx.oncomplete=()=>resolve(); tx.onerror=()=>reject(tx.error); }); }
  async clear(){ const db=await this.dbPromise; return new Promise((resolve,reject)=>{ const tx=db.transaction(STORE,'readwrite'); tx.objectStore(STORE).delete(KEY); tx.oncomplete=()=>resolve(); tx.onerror=()=>reject(tx.error); }); }
}
