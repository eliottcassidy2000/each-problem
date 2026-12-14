# Erdős #151: 117 no-touch free edges via mate vertex covers

**Proved by reduction and an exact finite replay.** A graph of order at least forty and maximum degree nine has a safe ten-set if it has at most 117 edges in no triangle and none meet a degree-nine vertex. Safe means containing no ambient maximal clique of size at least two. This extends the [forced-triangle support atlas](https://github.com/eliottcassidy2000/math/blob/c3cd790fdf1b653d209543c19328c82ec716b942/research/erdos151_no_touch_114_triangle_forced_blockers_20261214.md) and the [diagonal incompatibility at 115](https://github.com/eliottcassidy2000/math/blob/56ce5582cf933823167c531e1e66badf088e5994/research/erdos151_no_touch_115_diagonal_incompatibility_20261214.md). The marked and unrestricted problems remain open.

## Compress all mate blockers to a sum of vertex-cover numbers

Use the support graph and square exchange from the atlas: for a square, remove its four parents and add its four double-free representatives plus a simple mate of any one corner. A blocker among representatives (RR) is a selected diagonal. A representative–mate blocker (RM) kills only the variant using that particular mate. We consider the remaining 19-support chart, the 4-by-5 rectangle grid missing one support cell, with all nine parents simple. It has 48 squares. In this bipartite chart each RR blocker belongs to at most one square.

Let Q be the family of q squares that have no RR blocker. For each distinct pair of rows i,j, make a graph on columns in which cd is an edge if the square with rows i,j and columns c,d is in Q. For the mate at row i, a blocker for this square must meet the representative at (j,c) or (j,d). Thus the chosen RM blockers of this type must form a vertex cover of the column graph. The mate at row j pays a *separate* copy of the same vertex-cover number. Repeat with the roles of rows and columns reversed. No chosen RM belongs to two such bills: its mate determines one coordinate in the support, and the other endpoint of that support determines the second. So any all-variant cover requires at least
```
(48-q) + 2[sum over row pairs tau(column graph)
           + sum over column pairs tau(row graph)].
```
These are necessary costs in a relaxed model ignoring other impossibility constraints.

For q>0, the bracketed term is at least ceil(q/4)+ceil(q/3) because an individual vertex covers at most four or three edges on the respective sides. It is also at least r+c if Q uses r distinct row pairs and c distinct column pairs, where rc≥q. The small arithmetic replay below shows these bounds alone make the doubled term at least q+3 except possibly q=12. At q=12, a doubled cost ≤14 requires r+c≤7 and rc≥12, hence (r,c)=(3,4) or (4,3), Q is the full Cartesian product of these pair families, and every nonempty pair graph has vertex-cover number one. Consequently both pair families are stars, forcing three row pairs and four column pairs. These stars span *all* the rows and columns; their Cartesian product includes a rectangle through the missing cell, which is impossible. Thus any nonempty Q requires at least 51 blockers in total.

With at most 50 blockers, every square therefore has an RR blocker. The grid contains a complete 4-by-4 subgrid (discard the missing cell's column). Choose one of the available diagonals per square inside this subgrid. The replay shows **every** such selection has a triangle. This uses no degree cap on the chosen diagonals. A triangle of free edges is impossible. Hence 50 blockers do not suffice.

## Recheck the atlas at 117

In the [pinned 114 replay](https://github.com/eliottcassidy2000/math/blob/c3cd790fdf1b653d209543c19328c82ec716b942/research/erdos151_no_touch_114_triangle_forced_blockers_20261214.md#exact-javascript-replay), retain its definitions and replace the literal 114 with 117 only in row generation, the argument to `scans`, and the nine-usable budget `117-h-k`. Do not require the old minimum of 48. The 43 ledger rows and the eight mixed chart families are unchanged; the mixed margins, in the original key order, are `[1e9,1e9,1e9,576,480,1392,288,708]`. Every nonpositive nine-usable board has either all nine simple mates and 19 supports with budget ≤50 (the preceding proof), or seven simple mates and 20 supports with budget ≤48. Specifically, replace the update to `mn` in the nine-usable loop by:

```js
const U=117-h-k, margin=board(m,k===19?K.filter((_,j)=>i!==j):K,U,9)[0];
if(margin<=0 && !(w===9&&k===19&&U<=50 || w===7&&k===20&&U<=48))
  throw Error("uncovered chart");
```

In the seven-simple, 20-support case the chart is K(4,5). Up to permutations within its two parts, the missing simple mates are either both on the four-side, one on each side, or both on the five-side. For each form the integer packet below weights square–mate variants so that every possible blocker has load at most 4096. Total loads are 225280, 210897 and 221184 respectively, all strictly greater than 48 times 4096. These are static integer witnesses; neither LP output nor floating-point arithmetic is needed for verification. Blockers are permitted even if additional forced-edge restrictions would prohibit them. The proof only uses the 20 charged supports on this chart, which is safe even if there is an additional uncharged support.

## Exact new checks (standalone)
```js
function diagonalBoard4(){
 const E=new Map, cs=[], key=(x,y)=>16*Math.min(x,y)+Math.max(x,y);
 let n=0;
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)
  for(let c=0;c<4;c++)for(let d=c+1;d<4;d++){
   ++n; E.set(key(4*a+c,4*b+d),n); E.set(key(4*a+d,4*b+c),-n);
  }
 for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++){
  let t=[E.get(key(a,b)),E.get(key(a,c)),E.get(key(b,c))];
  if(t.every(Boolean))cs.push(t.map(i=>-i));
 }
 const val=(A,k)=>A[Math.abs(k)]*Math.sign(k);
 let nodes=0;
 function search(A){
  ++nodes;
  for(;;){
   let changed=false;
   for(const c of cs)if(!c.some(k=>val(A,k)>0)){
    const u=c.filter(k=>!val(A,k));
    if(!u.length)return false;
    if(u.length===1){A[Math.abs(u[0])]=Math.sign(u[0]);changed=true;}
   }
   if(!changed)break;
  }
  const S=new Int32Array(n+1);
  for(const c of cs)if(!c.some(k=>val(A,k)>0)){
   const u=c.filter(k=>!val(A,k));
   for(const k of u)S[Math.abs(k)]+=u.length===2?7:1;
  }
  let j=0;for(let i=1;i<=n;i++)if(!A[i]&&(!j||S[j]<S[i]))j=i;
  if(!j)return true;
  for(const sign of [1,-1]){const B=A.slice();B[j]=sign;if(search(B))return true;}
  return false;
 }
 for(const sign of [1,-1]){
  const A=new Int8Array(n+1);A[1]=sign;
  if(search(A))throw Error("triangle-free diagonal selection");
 }
 return [n,cs.length,nodes];
}
function variants(mk,E) {
 const M=Array.from({length:9},()=>Array(9).fill(-1));
 E.forEach(([a,b],i)=>M[a][b]=M[b][a]=i);
 let arr=[];
 const opp=(x,y)=>100*Math.min(x,y)+Math.max(x,y);
 for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)for(let c=a+1;c<9;c++)for(let d=b+1;d<9;d++){
   if(c===b||c===d||M[a][b]<0||M[b][c]<0||M[c][d]<0||M[d][a]<0)continue;
   let es=[M[a][b],M[b][c],M[c][d],M[d][a]];
   for(const r of [a,b,c,d])if((mk>>r)&1){
    arr.push([opp(es[0],es[2]),opp(es[1],es[3]),...es.filter(e=>!E[e].includes(r)).map(e=>3000+9*e+r)]);
   }
 }
 return arr;
}


for(let q=1;q<=48;q++){
 let b=Infinity;
 for(let r=1;r<=6;r++)for(let c=1;c<=10;c++)if(r*c>=q)b=Math.min(b,r+c);
 if(q!==12 && 2*Math.max(b,Math.ceil(q/4)+Math.ceil(q/3))<q+3)
  throw Error("mate cover bound "+q);
}
const Z=diagonalBoard4();
if(String(Z.slice(0,2))!=="36,96")throw Error("diagonal clauses "+Z);
const K=Array.from({length:20},(_,i)=>[Math.floor(i/5),4+i%5]);
const P=[[508,"1kw.0.0.1kw.0.1kw.1kw.0.0.1kw.1kw.35s.0.0.1kw.1kw.0.1kw.0.1kw.1kw.0.1kw.0.1kw.1kw.1kw.0.1kw.0.1kw.1kw.0.0.1kw.1kw.1kw.0.0.0.35s.0.1kw.1kw.0.0.35s.35s.0.0.1kw.1kw.0.1kw.1kw.0.0.1kw.0.35s.1kw.0.1kw.0.35s.0.1kw.1kw.0.35s.0.0.0.0.0.0.35s.35s.0.0.1kw.0.1kw.0.1kw.1kw.1kw.0.1kw.0.1kw.1kw.0.1kw.1kw.35s.0.0.1kw.1kw.0.1kw.0.1kw.35s.0.0.1kw.1kw.0.1kw.1kw.0.0.0.35s.0.1kw.1kw.0.0.35s.1kw.1kw.0.35s.0.0.1kw.0.1kw.0.35s.0.35s.0.0.0.0.35s.1kw.1kw.0.0.1kw.0.0.1kw.0.0.1kw.1kw.0.1kw.1kw.0.0.0.35s.0.0.1kw.0.1kw.1kw.1kw.0.0.1kw.0.0.1kw.0.0.0.35s.1kw.0.1kw.0"],[494,"1w9.19i.19i.0.0.0.0.0.y4.1f7.mr.0.0.35s.1kw.sg.1w9.h2.0.35s.h2.0.sg.2dc.0.19i.1w9.35s.0.0.2lv.0.jw.bd.0.19i.0.27n.y4.0.0.2lv.2ue.0.0.0.h2.27n.jw.sg.0.2ue.bd.0.19i.bd.1kw.bd.y4.1w9.1kw.1kw.0.0.1w9.19i.bd.19i.1kw.0.2ue.bd.bd.0.2ue.2ue.bd.0.1kw.13t.h2.0.0.35s.1kw.19i.0.0.sg.2dc.h2.mr.1f7.2op.h2.0.0.0.35s.0.21y.sg.mr.2j0.0.0.y4.0.0.27n.0.jw.21y.jw.h2.0.1f7.19i.13t.0.13t.y4.13t.0.0.21y.0.0.1w9.19i.2j0.bd.bd.0.0.bd.y4.1w9.0.1kw.0.1kw.mr.2j0.0.0.21y.0.13t.0.0.1w9.19i.1w9.19i.0.12e.0.0.74.0.0.y4.bd.0.1w9.0.35s.0.0.jw.2lv.0.0.0.2ue.bd.0.bd.19i.1kw.0.23d.bd.r0.0"],[463,"0.0.0.35s.0.0.0.35s.35s.0.0.0.0.0.0.35s.35s.0.0.0.35s.0.0.0.0.35s.0.35s.0.0.0.0.35s.1kw.0.1kw.1kw.1kw.0.0.1kw.1kw.1kw.1kw.0.0.1kw.1kw.1kw.0.1kw.1kw.0.1kw.0.1kw.1kw.1kw.1kw.0.1kw.0.0.1kw.0.0.0.35s.0.1kw.1kw.0.1kw.1kw.0.0.0.1kw.0.1kw.1kw.1kw.0.0.0.1kw.1kw.0.0.1kw.0.1kw.0.0.1kw.1kw.0.0.35s.0.0.0.35s.0.0.0.35s.0.0.0.0.35s.35s.0.0.0.35s.0.0.1kw.1kw.1kw.0.1kw.1kw.1kw.0.1kw.1kw.0.0.1kw.1kw.1kw.0.1kw.0.1kw.0.1kw.0.1kw.1kw.0.0.1kw.1kw.0.1kw.1kw.0.0.1kw.0.0.1kw.0.1kw.0.1kw.0.0.0.35s.0.0.0.35s.35s.0.0.1kw.0.1kw.1kw.1kw.0.0.1kw.1kw.1kw.0.0.1kw.0.0.0.35s.0.1kw.1kw.0"]];
for(const [m,record] of P){
 const A=record.split(".").map(x=>parseInt(x,36)), V=variants(m,K), D=new Map;
 if(A.length!==V.length||A.some(x=>!Number.isSafeInteger(x)||x<0))
   throw Error("invalid weights");
 for(let i=0;i<A.length;i++)for(const j of V[i])D.set(j,(D.get(j)||0)+A[i]);
 if(Math.max(...D.values())>4096||A.reduce((x,y)=>x+y)<=48*4096)
   throw Error("packet failed "+m);
}
```
