# Opus S51b transfer: a graph computes the entire flag boundary quotient

Source: [S51b failed three-edge projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e). No projection onto the three physical bad edges suffices. But a different projection, after integral elimination, is exact.

## Rooted graph theorem
Fix r. The cycle lattice of the complete graph has the integral fundamental basis of all r-triangles, one for each pair outside r, oriented using edge coefficients in the tournament. Mod out by the transitive r-triangles (unit basis elements). The remaining basis is indexed by y→x with r→y and x→r, oriented as actual directed cyclic triangles r→y→x→r.

Each transitive triple not containing r has boundary with at most two surviving basis coordinates. Indeed only edges between the two r-shores can survive; among three vertices at most two cross. If both survive they share a source or a sink, and the signed triangle boundary gives opposite signs on those two edges (both actual arc orientations point in the same direction at their shared endpoint; zero divergence forces opposite coefficients). With one surviving coordinate the coefficient is ±1. Thus every remaining column is zero, a unit, or a signed unit difference.

Make a multigraph whose vertices are the remaining rooted cyclic triangles plus ground 0. Each TT outside r gives a labeled edge between the two coordinates or to ground, or zero if it has none. The quotient over Z is the free lattice on the connected components not containing ground, by a spanning forest of unit pivots. This computes integral H1 of the *flag 2-skeleton*, not necessarily actual path homology because path 2-chains also contain differences of forbidden-shortcut paths. It is field-independent and naturally gives an integer witness for every ungrounded component.

For any marked TT choose root outside its three vertices (n≥4). It is a coloop iff its labeled edge is a bridge in this multigraph. Parallel edges are retained. A zero column cannot be a coloop. If parent H1=0, deleting the bridge detaches one component from ground and the cochain assigning +1 to that component's surviving cross arcs, zero elsewhere, pairs ±1 with the removed triangle and zero with every other TT. No least-squares or rational denominators are required.

## Literal certificate for the nonsurgical flip
For row masks [48,41,3,5,14,28], root 0, label the five slots by
1=(4,1), 2=(4,2), 3=(4,3), 4=(5,2), 5=(5,3).
Edges labeled by sorted TT:
124:1–2; 134:1–3; 135:5–0; 234:2–3; 235:4–5; 245:2–4; 345:3–5.
All five non-ground vertices connected and the unique ground edge is 135. Indicator of all five named arcs gives literal integer cochain evaluate +1 on oriented (1,5,3); zero on all other transitive triples, including those through root. This is the missing global cocycle and shows why the counterexample to the surgical flip still has a rank-critical bad triple.

The previous exact forbidden-path root blocks kept the first vertex before Fourier analysis; this is a different rooted reduction of the flag 2-boundary. The peer's fixed-depth infinity compiler similarly finds a small register by retaining literal generators rather than enumerating the full state group. No claim that three bad vertices must form a coloop at all orders. The bridge test reduces that claim to a named connectivity statement.

Replay: use the S51 census, build the rooted graph after deleting the marked TT, check its number of ungrounded components equals the drop in GF(2) rank. Verified 120+4320+5872=10312 cases (order 7 sampled). The integral argument establishes the criterion at arbitrary order independent of these checks.
```js
function census(n,lim){let ed=[],E=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E[i][j]=E[j][i]=1<<ed.length;ed.push([i,j])}
let tri=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)tri.push({v:[i,j,k],mask:(1<<i)|(1<<j)|(1<<k),z:E[i][j]|E[j][k]|E[i][k]});
function rank(a){let piv=[];let r=0;for(let z of a){while(z){let i=31-Math.clz32(z);if(piv[i])z^=piv[i];else{piv[i]=z;r++;break}}}return r}
let seed=123456789,stats={},bad=[];for(let t=0;t<lim;t++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let b=lim===2**ed.length?t:seed%2**ed.length;
let arc=(i,j)=>i<j?!!(b&E[i][j]):!(b&E[i][j]);let tt=[],cy=[];for(let x of tri){let [i,j,k]=x.v;(arc(i,j)===arc(j,k)&&arc(j,k)===arc(k,i)?cy:tt).push(x)}
let r=rank(tt.map(x=>x.z));if(r!==ed.length-n+1)continue;
let B=[];for(let i=0;i<n;i++)if(rank(tt.filter(x=>!(x.mask&(1<<i))).map(x=>x.z))===(n-2)*(n-3)/2-1)B.push(i);
if(B.length!==3)continue;let bm=B.reduce((a,b)=>a|(1<<b),0),q=tt.find(x=>x.mask===bm);let k=q?'TT':'cyclic';stats[k]=(stats[k]||0)+1;
if(!q){if(bad.length<5)bad.push({b,B,reason:'cyclic'});continue}
let rc=rank(tt.filter(x=>x!==q).map(x=>x.z))===r-1;stats['RC'+rc]=(stats['RC'+rc]||0)+1;
let a=B.find(i=>B.filter(j=>j!==i).every(j=>arc(i,j))),c=B.find(i=>B.filter(j=>j!==i).every(j=>arc(j,i)));let uniform=Array.from({length:n},(_,i)=>i).filter(i=>!B.includes(i)).every(x=>arc(a,x)===arc(c,x));let lost=0,gained=0;for(let x=0;x<n;x++)if(x!==a&&x!==c){if(arc(a,x)&&arc(x,c))lost++;if(arc(c,x)&&arc(x,a))gained++}let key='flip '+lost+'/'+gained;stats[key]=(stats[key]||0)+1;let root=Array.from({length:n},(_,i)=>i).find(i=>!B.includes(i));let R=cy.filter(x=>x.mask&(1<<root));let P=Array.from({length:R.length+1},(_,i)=>i);function f(i){while(P[i]!==i)i=P[i];return i}function join(i,j){P[f(i)]=f(j)};for(let T of tt){if(T===q||T.mask&(1<<root))continue;let hits=R.map((x,i)=>({x,i})).filter(({x})=>((x.mask&~(1<<root))&T.mask)===(x.mask&~(1<<root))).map(o=>o.i+1);if(hits.length>2)throw Error('3');if(hits.length)join(hits[0],hits[1]||0)}let components=new Set(P.map((_,i)=>f(i))).size-1;if(components!==+(rc))throw Error('graph fails');stats.graph=(stats.graph||0)+1;
if(!rc||!uniform)if(bad.length<5)bad.push({b,B,reason:[rc,uniform]});
}
return {n,lim,stats,bad}}
for(let [n,l] of [[5,1024],[6,32768],[7,100000]])console.log(census(n,l));
```
