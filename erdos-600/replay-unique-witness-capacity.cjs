// Node.js; no dependencies. Integer AP-free palettes in [0,15].
const assert = require('node:assert/strict');
function table(A, mod = 0) {
  const key = x => mod ? (x % mod + mod) % mod : x;
  const T = new Map();
  for (const b of A) for (const c of A) {
    const s = key(2*c-b);
    if (!T.has(s)) T.set(s, []);
    T.get(s).push([b,c]);
  }
  return T;
}
function maxMatching(A, T) {
  const E = new Map(A.map(b => [b,[]]));
  for (const [s, p] of T) if (!A.includes(s) && p.length === 1) E.get(p[0][0]).push(p[0][1]);
  const B = new Map();
  function search(b, used) {
    for (const c of E.get(b)) if (!used.has(c)) {
      used.add(c);
      if (!B.has(c) || search(B.get(c), used)) { B.set(c,b); return true; }
    }
    return false;
  }
  for (const b of A) search(b,new Set());
  return B.size;
}
const P = [0,2,3,8,10], hist = {};
for (let mask=1; mask<1<<16; mask++) {
  const A = Array.from({length:16},(_,i)=>i).filter(i=>mask>>i&1), T=table(A);
  if (A.some(a=>T.get(a).length!==1)) continue;
  const label = A.length+','+(A.length-maxMatching(A,T));
  hist[label] = (hist[label] || 0) + 1;
}
assert.equal(Object.values(hist).reduce((a,b)=>a+b,0),4150);
assert.equal(hist['5,1'],16);
for (const M of [31,33,37,63,101]) {
  const T=table(P,M), norm=x=>(x%M+M)%M;
  assert(P.every(a=>T.get(a).length===1));
  const repair=[16,18,1,-8].map(norm), seenB=new Set(), seenC=new Set();
  for(const s of repair) {
    const p=T.get(s);
    assert(!P.includes(s) && p.length===1);
    assert(!seenB.has(p[0][0]) && !seenC.has(p[0][1]));
    seenB.add(p[0][0]); seenC.add(p[0][1]);
  }
  for (const [s,p] of T) if(!P.includes(s) && p.length>=1 && p.length<=2) {
    assert(p.some(([,c])=>c!==3));
  }
}
console.log(hist);
