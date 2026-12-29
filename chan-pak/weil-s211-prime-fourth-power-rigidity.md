# Prime-fourth-power rigidity at every ambient order

Chronological transfer 581, index 5228, S197. Extends [the archived prime cube result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md).

**Theorem.** If H(T)=p^4 for a prime p>=5, then Aut(T)=1. This is an exclusion of symmetry, not an assertion that every p^4 occurs, nor a proof of the Chan–Pak spectrum. Inherit the odd-cycle collection formula and free Hamilton-word action from [S196](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md). No literature priority claim.

An order-p automorphism exists if Aut(T) is nontrivial, since its order divides H. Each moving orbit has p vertices and induces a regular circulant, and disjoint induced subtournaments give a product lower bound on H by odd-cycle collections. Strong components factor H; fixed vertices see a moving orbit uniformly.

## All p>=17 without a large circulant census

For a regular p-tournament, delete k vertices and let r=p-k. Every remaining outdegree lies within k/2 of (r−1)/2. The number of cyclic triangles equals r(r²−1)/24 − (1/2) sum_v (d_v−(r−1)/2)². It is consequently at least

    L_k = (p−k)((p−k)^2−1−3k²)/24.

Select three disjoint cyclic triangles in order: at least L_0 L_3 L_6 ordered choices, each unordered pack counted six times. The odd-cycle formula charges weight 8 to each pack. Hence H >= 8 L_0 L_3 L_6/6. At p=17, the three bounds are 204,98,11/2, giving 146608 >17^4=83521. The ratio of this lower bound to p^4 is increasing for p>=17: up to a positive constant it is

    p²(1−3/p)(1−6/p)(1−1/p²)(1−6/p−19/p²)(1−12/p−73/p²),

a product of positive increasing factors. Thus p>=17 is impossible.

At p=11 and13 the archived complete cyclic banks have minima 92411 and3669497, larger than p^4. The independent subset-DP replay below reproduces both.

## p=7

Two moving orbits give at least175²>2401. There is therefore one moving module M, H(M) in {175,189}, F2(M)=1638 (ordered two nonempty path covers, archived exact orbit inventory). If it is a whole SCC, its count must divide2401, impossible. Otherwise its strong quotient contains a directed triangle through the mark, giving an induced cyclic expansion U with H=3H(M)+F2(M) in {2163,2205}. If this is the full SCC, neither count divides2401.

If the quotient is larger, either a vertex mixed on that triangle creates a strong four-quotient, or the triangle is a proper module admitting an external cyclic pair. In the latter case H>=3H(U)>2401. In the former case the rooted strong-four coefficient table of S196 gives H>=5H(M)+2F2(M)>=4151>2401. All ambient orders excluded.

## p=5: two moving orbits

Every five-circulant is the same regular class with H=15, F2=90. Three moving orbits give at least3375>625. If exactly two, then in appropriate coordinates their cross arcs are determined by a five-bit skew-*between*-orbit word (no antipodal constraint because the shores differ). For nonconstant word, complete 4×4×30=480 enumeration gives minimum H=8175 for the ten moving vertices. The raw DP below verifies it.

For a constant word the two orbits are both modules. Contract both. If either is a whole SCC, 15 divides H, impossible. Otherwise there is a directed triangle through one contracted module. If the triangle also contains the other marked module, its three rotations give at least3·15²=675 actual paths. If it does not, its induced cyclic expansion has H=135 and is disjoint from the other orbit, giving at least135·15=2025. Both contradict625.

## p=5: one moving orbit, complete bounded frontier

Now the sole orbit M is a module. In its strong SCC contract M to the mark. If the quotient is a singleton, 15 divides H. Otherwise select a directed triangle through the mark (every vertex of a strong tournament belongs to one). Starting with that rooted triangle, every target strong quotient can be grown by one of two extensions: a vertex mixed on the current induced strong core, or a cyclic ear of two vertices uniform to the core and opposite to one another. Proof: if no mixed vertex exists, the core is a module; strongness guarantees an arc from the core's out-neighbors to its in-neighbors. These operations preserve strongness, and may be iterated within the target quotient. This is the same physical grammar as the [one-ear hull theorem](https://github.com/eliottcassidy2000/each-problem/commit/70647bb2d73d8eafddf075c7b3af68b431505463), though its stronger at-most-one-ear claim is unnecessary here.

At every node re-expand the root as the fixed regular five-board. Discard if H>625 by induced monotonicity. The complete finite frontier (no quotient isomorphism reduction, only exact labeled duplicate removal) is:

| quotient order | visited | retained | retained H histogram |
|---|---:|---:|---|
|3|1|1|135:1|
|4|6|6|255:2,345:4|
|5|85|14|405:2,495:6,585:6|
|6|426|0|none|
|7|14|0|none|

Every extension adds one or two vertices; both consecutive empty levels close the arbitrary-order grammar. The strong SCC's H must divide625 and be at least135, so it must equal625. No retained node does. This proves the final case. The finite check uses no unproved classification of all tournaments, no random search, and no global order bound on weak boards.

## Replay

Standalone JS, exact counts: intermediate integer DP values are below 13! < 2^53, so binary64 addition is exact. The four cyclic banks, 480 mixed boards, and 532 quotient visits were actually run. Root expansion uses cyclic(5,3), and multiplication by nonzero residues transports all four five-orbit connection sets to this one.
```js
function H(a){let n=a.length,M=1<<n,D=new Float64Array(M*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<M;m++)for(let i=0;i<n;i++){let v=D[m*n+i];if(v){let t=a[i]&~m;while(t){let bit=t&-t,j=31-Math.clz32(bit);D[(m|bit)*n+j]+=v;t-=bit;}}}let s=0;for(let i=0;i<n;i++)s+=D[(M-1)*n+i];return s}
function cyclic(p,s){let a=Array(p).fill(0);for(let i=0;i<p;i++)for(let d=1;d<=(p-1)/2;d++)a[i]|=1<<((i+((s>>(d-1)&1)?d:p-d))%p);return a}
for(let p of [5,7,11,13]){let hist={};for(let s=0;s<2**((p-1)/2);s++){let h=H(cyclic(p,s));hist[h]=(hist[h]??0)+1}console.log(p,hist)}
let mixedMin=Infinity;for(let s=0;s<4;s++)for(let t=0;t<4;t++)for(let c=1;c<31;c++){let a=cyclic(5,s).concat(cyclic(5,t).map(v=>v<<5));for(let i=0;i<5;i++)for(let j=0;j<5;j++){if(c>>((j-i+5)%5)&1)a[i]|=1<<(5+j);else a[5+j]|=1<<i}mixedMin=Math.min(mixedMin,H(a))}
if(mixedMin!==8175)throw Error('mixed bank');console.log('mixed min',mixedMin)
function expand(q){let n=q.length,a=cyclic(5,3).concat(Array(n-1).fill(0));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q[i]>>j&1){let I=i?[i+4]:[0,1,2,3,4],J=j?[j+4]:[0,1,2,3,4];for(let u of I)for(let v of J)a[u]|=1<<v}return a}
let layers=Array.from({length:8},()=>new Map());layers[3].set("2,4,1",[2,4,1]);let stats={};
for(let n=3;n<=7;n++){let passed=0,hs={};for(let q of layers[n].values()){let h=H(expand(q));if(h>625)continue;passed++;hs[h]=(hs[h]??0)+1;if(h===625)throw Error("counterexample");if(n<7){for(let mask=1;mask<(1<<n)-1;mask++){let a=q.map((v,i)=>v|((mask>>i&1)?0:1<<n));a.push(mask);layers[n+1].set(a.join(),a)}if(n<6){let a=q.map(v=>v|1<<n);a.push(1<<(n+1),(1<<n)-1);layers[n+2].set(a.join(),a)}}}stats[n]=[layers[n].size,passed,hs]}
console.log(stats);if(stats[6][1]||stats[7][1])throw Error('frontier not closed');
```

## Three archive lenses
- [Finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md): the action forces a physical orbit, not merely an equal scalar.
- [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): use named disjoint triples before mixing their counts.
- [Prime form complement and degree cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4): regularity bounds both residual degree shores after deletion, not just their mean.

The natural next question: for each fixed exponent k, can deleting successive marked triangles and a finite orbit/frontier certificate settle prime-power rigidity beyond the fourth power? Higher powers can allow multiple moving orbits; one cannot extrapolate the single-module proof.
