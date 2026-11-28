// IndexedDB. Dữ liệu người dùng KHÔNG nằm trong mã nguồn; nâng version chỉ thêm store, không xóa dữ liệu cũ.
const STORES=['products','purchases','sales','ledger','journal','settings','repairs','days'];
const stamp=(s,v)=>{if(s!='settings')v._u=Date.now();return v};
const rq=r=>new Promise((a,b)=>{r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)});
const DB={db:null,
open(){return new Promise((res,rej)=>{const r=indexedDB.open('mobile-manager',3);
 r.onupgradeneeded=()=>{const d=r.result;STORES.forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id'})})};
 r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>rej(r.error)})},
all(s){return rq(this.db.transaction(s).objectStore(s).getAll())},
get(s,k){return rq(this.db.transaction(s).objectStore(s).get(k))},
put(s,v){return new Promise((a,b)=>{const t=this.db.transaction(s,'readwrite');t.objectStore(s).put(stamp(s,v));t.oncomplete=()=>{a();if(window.syncSoon)syncSoon()};t.onerror=()=>b(t.error)})},
// Giao dịch nguyên tử: lỗi/throw => hủy toàn bộ thay đổi.
tx(stores,fn,ng){return new Promise((res,rej)=>{const g=!ng&&stores.includes('journal');if(g&&!stores.includes('days'))stores=[...stores,'days'];const t=this.db.transaction(stores,'readwrite');
 const h={get:(s,k)=>rq(t.objectStore(s).get(k)),put:(s,v)=>t.objectStore(s).put(stamp(s,v)),raw:(s,v)=>t.objectStore(s).put(v),all:s=>rq(t.objectStore(s).getAll())};
 let out;t.oncomplete=()=>{res(out);if(!ng&&window.syncSoon)syncSoon()};t.onabort=()=>rej(t.error||new Error('Giao dịch bị hủy'));
 (g?h.get('days',dkey()).then(d=>{if(d&&d.status=='closed')throw new Error('Ngày đã chốt sổ. Vào Quản lý > Sổ ngày để mở lại.')}).then(()=>fn(h)):fn(h)).then(v=>{out=v}).catch(e=>{rej(e);try{t.abort()}catch(_){}})})},
async dump(){const o={};for(const s of STORES)o[s]=await this.all(s);return o}
};
DB.restore=function(data){return new Promise((res,rej)=>{const t=this.db.transaction(STORES,'readwrite');
 STORES.forEach(s=>{const o=t.objectStore(s);o.clear();(data[s]||[]).forEach(v=>o.put(v))});
 t.oncomplete=res;t.onabort=()=>rej(t.error)})};
