/* 公布欄資料存取：inbox = 等待審核，board = 已貼上公布欄 */
import cfg from './firebase-config.js';
const V = '12.19.0';
export const ready = !!(cfg && cfg.apiKey && cfg.projectId);
let fbP = null;
function fb(){
  if (!ready) return Promise.reject(new Error('not-configured'));
  if (!fbP) fbP = Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)
  ]).then(([app, fs]) => ({ app: app.initializeApp(cfg), fs }));
  return fbP;
}
const db = async () => { const { app, fs } = await fb(); return { d: fs.getFirestore(app), fs }; };

/* 族人送出一張拍立得（進 inbox 等審核） */
export async function submitPost({ img, w, h, name, msg }){
  const { d, fs } = await db();
  await fs.addDoc(fs.collection(d, 'inbox'), {
    img, w, h, name: (name || '').slice(0, 20), msg: (msg || '').slice(0, 40), createdAt: fs.serverTimestamp()
  });
}

/* 讀公布欄上的照片，新的在前；after = 上一頁最後一筆，用來「看更多」 */
export async function loadBoard(n = 30, after = null){
  const { d, fs } = await db();
  const parts = [fs.collection(d, 'board'), fs.orderBy('approvedAt', 'desc')];
  if (after) parts.push(fs.startAfter(after));
  parts.push(fs.limit(n));
  const snap = await fs.getDocs(fs.query(...parts));
  return { items: snap.docs.map(x => ({ id: x.id, ...x.data() })), last: snap.docs[snap.docs.length - 1] || null, more: snap.size === n };
}

/* ---- 以下只有管理員（審核的人）用得到 ---- */
async function auth(){
  const { app } = await fb();
  const a = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  return { au: a.getAuth(app), a };
}
export async function onUser(cb){ const { au, a } = await auth(); a.onAuthStateChanged(au, cb); }
export async function signIn(){ const { au, a } = await auth(); await a.signInWithPopup(au, new a.GoogleAuthProvider()); }
export async function signOut(){ const { au, a } = await auth(); await a.signOut(au); }
export async function watchInbox(cb, err){
  const { d, fs } = await db();
  return fs.onSnapshot(fs.query(fs.collection(d, 'inbox'), fs.orderBy('createdAt', 'asc')),
    s => cb(s.docs.map(x => ({ id: x.id, ...x.data() }))), err);
}
export async function watchBoard(cb, err){
  const { d, fs } = await db();
  return fs.onSnapshot(fs.query(fs.collection(d, 'board'), fs.orderBy('approvedAt', 'desc')),
    s => cb(s.docs.map(x => ({ id: x.id, ...x.data() }))), err);
}
export async function approve(p){
  const { d, fs } = await db();
  const b = fs.writeBatch(d);
  b.set(fs.doc(d, 'board', p.id), { img: p.img, w: p.w || 0, h: p.h || 0, name: p.name || '', msg: p.msg || '', createdAt: p.createdAt || fs.serverTimestamp(), approvedAt: fs.serverTimestamp() });
  b.delete(fs.doc(d, 'inbox', p.id));
  await b.commit();
}
export async function reject(id){ const { d, fs } = await db(); await fs.deleteDoc(fs.doc(d, 'inbox', id)); }
export async function unpost(id){ const { d, fs } = await db(); await fs.deleteDoc(fs.doc(d, 'board', id)); }

/* 只接受 JPEG data URL，避免奇怪的內容被當成圖片網址 */
export const safeImg = s => typeof s === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s.slice(0, 200)) ? s : '';
