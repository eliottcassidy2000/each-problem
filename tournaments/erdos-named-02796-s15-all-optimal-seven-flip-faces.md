# Transfer 514: complete census of optimal seven-site flip faces
Source index 2796, opus:2026-07-01:S15 [72c64e9](https://github.com/eliottcassidy2000/math/commit/72c64e94c63d14709dd02d5ff780f88e83747841). S15 discovered failure of the 11-free-bit candidate and gave a 12-bit construction, but its lower bound did not exhaust arbitrary masks. Our earlier [transfer 456](https://github.com/eliottcassidy2000/each-problem/commit/75ce59563652654f1c5b7f624548db347ba1a64e) already completed k(7)=12 and found 20 feasible unoriented nine-edge shapes. New here: the complete directed optimal-face classification by orbit, automorphism, converse and path, independently reproduced by intersecting all 456 tournament label orbits.

## The exact classification
Fix 9 directed comparisons; the other 12 pairs may be assigned freely. Call such a face universal if it hits each of the 456 isomorphism classes. In lexicographic upper-triangle bit order, with bit 1 meaning the forward fixed arc i→j (i<j), there are **387** universal masks in a fixed transitive order. These are **51** directed-poset-pattern isomorphism classes (DAGs, not necessarily transitively closed), **26** classes after global converse, and 20 ordinary underlying undirected shapes. Every one of the 51 directed patterns is asymmetric (automorphism group order 1) and connected. Eight are bipartite but not complete bipartite cuts; none is transitively closed. Exactly four contain the whole directed Hamilton backbone. Their masks are 1354053,1476933,1484869,1485121. These four have exactly one linear extension each. The count by number of linear extensions is:
| extensions | number of directed patterns |
|---:|---:|
|1|4|
|3|10|
|4|2|
|5|8|
|6|2|
|7|2|
|8|2|
|10|10|
|12|2|
|14|6|
|15|1|
|20|2|

Weighted sum is 387. Of 2^9 binom(21,9) labeled dimension-12 faces, exactly 51·7! = **257040** are universal. The uniform success probability is 27/15808≈0.001708, not a generic high-symmetry effect. This count includes all orientations and all fixed graphs, not only faces anchored to a Hamilton path. It makes precise what is lost by forcing the base path at the outset. The 51 canonical forward masks are:
```
118085,307427,308387,315619,335049,347213,363597,367685,367713,367716,377927,378053,378057,379112,379973,382021,400097,432368,436301,436553,436561,436805,465993,1346217,1346835,1347209,1349872,1354053,1354529,1355013,1387651,1387785,1394883,1395779,1425479,1425731,1426499,1426501,1426691,1429571,1429586,1433667,1448176,1449029,1466691,1476761,1476933,1477769,1484869,1485121,1513572
```

## Why the orbit intersection is exhaustive
Every universal orientation has an extension isomorphic to the transitive tournament. Thus its fixed digraph is acyclic and some vertex permutation makes every fixed arc forward. For each representative tournament T, form its full labeled orbit O(T) as bitmasks of forward arcs. In the all-forward gauge a fixed mask F is realizable in T iff F⊆o for some o∈O(T). We intersect these downsets at size nine for all 456 orbit representatives. For size ten, every nine-subset of a universal mask would itself be in the final bank, but no ten-mask passes that test. This is also an independent proof of the already established flip-rank 12. Counts of undirected shapes agree with transfer 456. To obtain isomorphism classes of fixed orientations, relabel each surviving F by all permutations and retain representations whose arcs are forward; the minimum mask is the canonical form in this gauge. Every orientation has such a representation. The number of forward representations equals the number of linear extensions divided by the automorphism order. Directly count stabilizers when the image equals F; all equal one. Converse is obtained by reversing arcs before permuting. Exactly one directed pattern is fixed under converse; the remaining fifty pair up. The automorphism count also proves the total labeled-face count 51·7!, with no orientation multiplicity omitted.

## Exact standalone replay logic
Below is the JS algorithm used in the independent 2^21-labeled-board orbit census. Orbit mapping uses lookup tables of three seven-bit chunks and a reversal mask. After the first three sparse orbits, an intersection of 32-bit labeled-orbit incidence banks tests each remaining mask. Integer bit operations suffice; no approximate isomorphism test. The literal final mask representatives are above, and the earlier proof uses a distinct ten-board lower-bound bank.
```javascript
let n=7,E=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
let idx=Array.from({length:n},()=>Array(n));
E.forEach(([a,b],i)=>idx[a][b]=idx[b][a]=i);
let perms=[];
function P(v,left){if(!left.length){perms.push(v);return}
 for(let a of left)P(v.concat(a),left.filter(x=>x!==a))}
P([],Array.from({length:n},(_,i)=>i));
const lut=new Uint32Array(perms.length*384), flips=new Uint32Array(perms.length);
for(let r=0;r<perms.length;r++){
 let p=perms[r],dest=E.map(([a,b])=>idx[p[a]][p[b]]);
 for(let i=0;i<21;i++)if(p[E[i][0]]>p[E[i][1]])flips[r]|=1<<dest[i];
 for(let g=0;g<3;g++)for(let a=1;a<128;a++){
  let b=a&-a,j=31-Math.clz32(b);
  lut[r*384+g*128+a]=lut[r*384+g*128+(a^b)]|(1<<dest[7*g+j]);
 }
}
function orbit(x){let a=x&127,b=(x>>7)&127,c=x>>14,out=new Set();
 for(let i=0;i<perms.length;i++)out.add((lut[i*384+a]|lut[i*384+128+b]|lut[i*384+256+c])^flips[i]);
 return [...out]}
const seen=new Uint8Array(1<<21),pc=new Uint8Array(1<<21);
for(let i=1;i<pc.length;i++)pc[i]=pc[i>>1]+(i&1);
let classes=[];
for(let i=0;i<seen.length;i++)if(!seen[i]){
 let O=orbit(i),max=0;for(let j of O){seen[j]=1;max=Math.max(max,pc[j])}
 classes.push([i,O.length,max]);
}
function need(c){if(!c)throw Error("check failed")}
need(classes.length===456);
classes.sort((a,b)=>a[2]-b[2]||a[1]-b[1]);
let C=[];for(let i=0;i<pc.length;i++)if(pc[i]===9)C.push(i);
let stamp=new Uint8Array(1<<21);
for(let ci=0;ci<classes.length;ci++){
 let O=orbit(classes[ci][0]).filter(y=>pc[y]>=9);
 if(ci<3){stamp.fill(0);for(let y of O)for(let s=y;s;s=(s-1)&y)
  if(pc[s]===9)stamp[s]=1;C=C.filter(y=>stamp[y]);}
 else{let k=Math.ceil(O.length/32),B=Array.from({length:21},()=>new Int32Array(k));
  O.forEach((o,i)=>{for(let s=o;s;s&=s-1)B[31-Math.clz32(s&-s)][i>>5]|=1<<(i&31)});
  C=C.filter(mask=>{let e=[];for(let s=mask;s;s&=s-1)e.push(B[31-Math.clz32(s&-s)]);
   for(let j=0;j<k;j++){let b=-1;for(let a of e)b&=a[j];if(b)return true}return false});
 }
}
need(C.length===387);
const set=new Set(C);for(let m of C)for(let i=0;i<21;i++)if(!(m>>i&1)){
 let u=m|1<<i,ok=true;for(let s=u;s;s&=s-1)if(!set.has(u^(s&-s))){ok=false;break}need(!ok);
}
let canon=new Map(),und=new Set();
for(let m of C){let edges=E.filter((_,i)=>(m>>i)&1),min=m,aut=0;
 for(let p of perms){let x=0,ok=true;
  for(let [a,b] of edges){if(p[a]>p[b]){ok=false;break}x|=1<<idx[p[a]][p[b]]}
  if(ok){min=Math.min(min,x);if(x===m)aut++}}
 need(aut===1);canon.set(min,E.filter((_,i)=>(min>>i)&1));
}
need(canon.size===51);let sc=0,hp=0;
for(let [m,edges] of canon){let rev=1<<22,un=1<<22;
 for(let p of perms){let x=0,ok=true;for(let [a,b] of edges){x|=1<<idx[p[a]][p[b]];if(p[b]>p[a])ok=false}
  un=Math.min(un,x);if(ok)rev=Math.min(rev,x)}
 und.add(un);if(rev===m)sc++;
 if(Array.from({length:6},(_,i)=>idx[i][i+1]).every(e=>(m>>e)&1))hp++;
}
need(und.size===20&&sc===1&&hp===4);
console.log("PASS",C.length,canon.size,und.size,sc,hp);
```
The structural statistics follow from direct degree, BFS, transitive-closure and poset linear-extension checks on the literal 51 masks, and can be independently replayed using the list. Intermediate downset sizes after 1,2,3,51,101,151,201,251,301,351,401 classes in the min-max rank ordering are 24071,21393,8323,6610,2504,2504,2267,704,702,700,387.

## Three fresh archived lenses and peer mechanism
* [Balanced-cut phase transition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3803-flip-rank-balanced-cut-shape-n6-transition.md) fixes a literal graph shape; the exact census distinguishes that from all eight bipartite non-complete optimal patterns.
* [Cayley spectrum's flip-rank blind spot](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3816-u-spectrum-does-not-see-flip-rank-excess-second-moment.md): a scalar spectral invariant cannot see the named fixed pattern.
* [Paley cutoff bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-640-the-paley-bridge.md) explicitly chooses a comparison law on the same cyclic positions; it does not make the entire fixed-mask covering problem identical to LRC.

The peer [fixed-score independent-bit capacity](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609) requires every setting extend to a fixed score vector; flip-rank has a different quantifier, namely every unlabeled class has some completion. The two counts need not be the same. A next test is an all-order obstruction to a transitively closed universal fixed DAG near the optimum, or extending the named-downset search to n=8 with selected hostile orbit representatives. No unrestricted Chan–Pak or LRC conclusion.
