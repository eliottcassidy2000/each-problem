# Regular and distinct H2 agree for every Paley tournament
2026-12-29. Extends the [repeated-root contact split](https://github.com/eliottcassidy2000/each-problem/commit/8d5f0b14310f8d26ccdbf75c580816287c2463c7) using [Euler's one-sided distinct prism](https://github.com/eliottcassidy2000/each-problem/commit/126ee284ac94f254e3c0bb20a12f9ab65e863962). This proves equality, not that the common group always vanishes.

**Theorem.** For every prime power q≡3 mod4, the natural inclusion of the distinct-vertex path complex of the Paley tournament P_q into its regular path complex induces an isomorphism on H2 integrally and over every field.

## Small generating bank for the extra regular boundaries
In any doubly regular tournament of order q=4h+3, the rooted contact graph G_v is (h+1)-regular on each shore of size d=2h+1. Any two left vertices have a common right neighbor, since their degree exceeds d/2. Every integral cycle decomposes into simple cycles; a chord splits any non-induced cycle. If a chordless cycle has length 2k≥8, choose two left vertices at distance four measured around the cycle. They have a common right neighbor, necessarily outside the cycle (else it would be a chord). The length-two connecting path splits the oriented cycle into a signed six-cycle and a shorter cycle of length 2k−2; use induction. Thus 4- and 6-cycles generate Z1(G_v;Z), with coefficients ±1 in every step. This holds for all doubly regular tournaments, regardless of field.

By the contact split, the only extra regular Ω3 boundaries come from these graph cycles. Euler's prism fills each distinctly if the used inshore vertices have a common outneighbor other than v and outside the cycle. For a 4-cycle, the inshore pair has h common outneighbors, one v; when h≥2 there is another. Such a witness cannot be a used inshore vertex (no loop), nor a used outshore vertex (both adjacent contact arcs point from that vertex into the inshore).

## Elliptic-curve Hasse gate for six cycles
For distinct c1,c2,c3∈F_q, count common receivers w, with c_i→w iff χ(w−c_i)=1 for the quadratic character. The count outside {c1,c2,c3} is the sum of (1/8)∏(1+χ(w−c_i)). Extend the sum to all w; the three linear terms sum to zero, each quadratic cross-term sums to −1 (standard two-point character identity), and the cubic sum S is the point-count error on the nonsingular elliptic curve Y²=(X−c1)(X−c2)(X−c3). Hasse gives |S|≤2√q. At a triple vertex c_i, the product contributes 4/8 only if the other two vertices both point to c_i, and otherwise contributes zero. At most one vertex is such a sink. Therefore
```
#common receivers ≥ (q−7−2√q)/8.
```
For q>25 this is strictly greater than one. A 6-cycle has three inshore vertices, so v is one receiver and there is another w. Again w cannot be used inshore by lack of loops, nor used outshore because each used outshore vertex points into the used inshore twice. Hence every generating cycle has a distinct fill for q>25. The complexes agree in degrees ≤2, so their degree-two cycles agree; the boundary images in degree 2 agree by the above fillings. This proves equality integrally and over every field, with no use of a general tournament H2 vanishing assertion.

## Small orders
q=3: the directed triangle has no rooted contact cycle. q=7,11: the [independent integral distinct-path calculation](https://github.com/eliottcassidy2000/each-problem/commit/01da049dee944b92ad87945731b0c74608639831) gives H2=0 over all fields, so adding regular boundaries cannot change this. q=19,23: enumerate the 4/6 contact cycles at root 0; all admit a one-sided prism witness, with counts (72,270) and (176,847) respectively. Cyclic translation covers every root. The only smaller prime powers of order 3 mod4 are these five primes; 27 is already covered above.

Exact finite replay:
```js
function comb(a,k,i=0,p=[]){if(!k)return [p];let R=[];for(let j=i;j<=a.length-k;j++)R.push(...comb(a,k-1,j+1,[...p,a[j]]));return R}
for(let p of [19,23]){
 let Q=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p)),e=(a,b)=>Q.has((b-a+p)%p);
 let A=Array.from({length:p-1},(_,i)=>i+1).filter(i=>e(0,i)),B=Array.from({length:p-1},(_,i)=>i+1).filter(i=>e(i,0));
 for(let k of [2,3]){let n=0;
 for(let a of comb(A,k))for(let b of comb(B,k)){
 let da=a.map(x=>b.filter(y=>e(x,y)).length),db=b.map(y=>a.filter(x=>e(x,y)).length);
 if(![...da,...db].every(d=>d===2))continue;n++;
 let outside=Array.from({length:p},(_,i)=>i).filter(x=>x!==0&&!a.includes(x)&&!b.includes(x));
 if(!outside.some(w=>b.every(c=>e(c,w))||a.every(c=>e(w,c))))throw Error("missing witness");
 }console.log(p,k,n)}
}
```
Chorded six cycles need not be tested since a chord splits them into 4-cycles. The test above captures exactly induced 4/6 cycles. All rank arguments are integral, and the listed small q unit pivots certify base change.

This is a genuine use of elliptic-curve point counts in a tournament homological comparison: Hasse supplies a physical substitute endpoint, not a rank/BSD analogy. It also narrows the general open question: for non-Paley doubly regular tournaments, only six-cycle witness/repair remains after the universal four/six generating bank.
