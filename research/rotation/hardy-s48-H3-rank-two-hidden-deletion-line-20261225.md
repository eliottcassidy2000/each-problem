# Rank-two H3 with only one visible deletion line, integrally

Source [KPS S48](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md) documents the first computational refutation of universal β3≤1. Independently replayed deterministic masks at n=8, finding three rank-two examples: 90777291, 7174640, 252519470 (lexicographic arcs i<j, bit1 means i→j); all have scores sorted 2,3,3,3,4,4,4,5.

For the first board **H3=Z²**, with J4 rank440, allowed boundary image rank59, raw D3 kernel rank61; signed elimination uses unit pivots throughout. All eight deletion inclusions can be computed in that same parent cokernel. Deleting sites 0 or 5 gives the *same* primitive rank-one image, all other six deletions have zero image. Moreover the two reduced parent generators have a unit 2×2 coordinate minor at rows 148 and 246; both deletion maps land in the second generator (exactly equal signed vectors). Thus

    H3(T) / Σ_v im H3(T-v) = Z.

This is a new precise obstruction to any generation-by-deletion proof: even summing every deletion image misses a primitive class. The same statement holds over every field because the elimination pivots and the separating minor are units. It does not assert that all child H3 groups vanish when their inclusion maps vanish.

Replay:
```js
const board=(n,b)=>{let a=Array.from({length:n},()=>Array(n).fill(0)),i=0;for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){a[x][y]=(b>>i++)&1;a[y][x]=1-a[x][y]}return a};
const signed=(g,kills,liveMax)=>{let n=g.length,P=[Array.from({length:n},(_,i)=>[i])];for(let k=1;k<=4;k++){let now=[];for(let a of P[k-1])for(let b=0;b<n;b++)if(!a.includes(b)&&g[a.at(-1)][b])now.push([...a,b]);P.push(now)}let raw=k=>{let rows=new Map(P[k-1].map((a,i)=>[a.join(","),i]));return P[k].map(a=>{let x=new Map();for(let j=0;j<a.length;j++){let f=a.filter((_,i)=>i!==j).join(",");if(!rows.has(f))rows.set(f,rows.size);x.set(rows.get(f),j%2?-1:1)}return x})};let add=(a,b,k)=>{for(let [i,v] of b){let t=(a.get(i)||0)+k*v;if(t)a.set(i,t);else a.delete(i)}};let ins=(M,v,w)=>{while(v.size){let p=Math.max(...v.keys());if(M.has(p)){let [u,z]=M.get(p),k=-v.get(p);add(v,u,k);if(w)add(w,z,k)}else{let k=v.get(p);if(Math.abs(k)!==1)throw Error("nonunit "+k);if(k<0){for(let [i,x] of v)v.set(i,-x);if(w)for(let [i,x] of w)w.set(i,-x)}M.set(p,[v,w]);return null}}return w};let R3=raw(3),R4=raw(4),J=new Map(),B=new Map(),m=P[3].length;for(let v of R4){let a=new Map(),b=new Map();for(let [i,x] of v)(i>=m?a:b).set(i,x);let c=ins(J,a,b);if(c!==null)ins(B,c,null)}let N=(1<<n)-1,masks=P[3].map(a=>a.reduce((s,v)=>s|1<<v,0));let cert=[];for(let d of [0,...kills,...liveMax]){let M=new Map(),S=N^d,num=0,non=0,primitive=false,red=[];for(let i=0;i<R3.length;i++)if((masks[i]&S)===masks[i]){let c=ins(M,new Map(R3[i]),new Map([[i,1]]));if(c===null)continue;num++;for(let p of [...B.keys()].sort((a,b)=>b-a))if(c.has(p))add(c,B.get(p)[0],-c.get(p));if(c.size){red.push([...c].sort((a,b)=>a[0]-b[0]));non++;if([...c.values()].some(x=>Math.abs(x)===1))primitive=true}}cert.push({d,num,non,primitive,red})}return {J:J.size,B:B.size,cert}};
let R=signed(board(8,90777291),[],[1,2,4,8,16,32,64,128]);
if(R.J!==440||R.B!==59||R.cert[0].num!==61)throw Error("rank");
let A=R.cert[0].red[0],B=R.cert[0].red[2],entry=(q,i)=>new Map(q).get(i)||0;
if(Math.abs(entry(A,148)*entry(B,246)-entry(A,246)*entry(B,148))!==1) throw Error("minor");
if(JSON.stringify(R.cert[1].red)!==JSON.stringify([B])||JSON.stringify(R.cert[6].red)!==JSON.stringify([B]))throw Error("line");
for(let c of R.cert.slice(1))if(c.d!==1&&c.d!==32&&c.non!==0)throw Error("image");
console.log(R);
```

The [anti-aligned ten-site founder](https://github.com/eliottcassidy2000/each-problem/commit/e6b3479668375c490a6ef327035b3f3f7f8f0405) gives the opposite phenomenon: a one-dimensional image survives every single deletion. Neither rank-only schema transfers between them. Compare [Gauss's marked suspension](https://github.com/eliottcassidy2000/each-problem/commit/93d161f7b1bf13a67c3e8f9734b9fe87625a54cc), where the relative generator is explained by a connecting map. Here the invisible quotient is an absolute parent class. Open: find families whose deletion-invisible rank grows, without using a duplicate module that automatically makes a deletion surject.
