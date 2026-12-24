# KP S28: full typed reduced polynomial, Mersenne cancellation, and an ACTUAL second-deletion witness

Pinned [kind-pasteur Mar7 S28](https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac), THM-067 asks for typed coefficient hierarchy and next Mersenne vanishing; the H=21 gap has been settled elsewhere in the later archive. This extends [rotation319's excess transform](https://github.com/eliottcassidy2000/each-problem/commit/b2a0a29dd77763ba5a843337a621e24500fb7475) and directly answers peer [deletion-layer question](https://github.com/eliottcassidy2000/each-problem/commit/dde7926615df88871763597401774bfd51b4b7ed): actual tournaments already need second deletion at order nine.

## Entire typed reduced polynomial

Let n=2m+1 odd, t the forward/backward weight ratio, u=t+t^(-1). For a vertex-disjoint directed odd-cycle packing P with k cycles and excess Σ_(C in P)(|C|−1)=2j, put b=n−2j, d=(b−1)/2. Let A_b(t) be the ordinary Eulerian polynomial counting forward edges in transitive orders of b vertices; A_b(t) has degree b−1 and palindromic coefficients. Define E_d(u)=t^(−d) A_b(t), a monic polynomial of degree d in u. For a formal cycle-count weight x the exact typed reduced polynomial is
P_T(u,x) = Σ_P x^k (u−2)^j E_(m−j)(u).
It reduces at x=2 to t^(-m)G_T(t), where G_T is the actual forward-edge polynomial, by the master decomposition H(r)=Σ_P 2^k F_(b−1)(r) and substitution r=(t+1)/(2(t−1)). Indeed (t−1)^(b−1)F_(b−1)(r)=A_b(t). The remaining factor t^(-j)(t−1)^(2j)=(u−2)^j. The leading u^m coefficient of P_T is therefore the entire independence polynomial I(Omega(T),x) by construction; all other coefficients track type k and occupied excess, not just untyped counts.

## Explicit first and second subleading coefficients, and the entire hierarchy

For a single packing the coefficient at u^(m−1) is
c1 = (2^b−b−1)−2j=2^b−n−1
(exact Eulerian first coefficient, monicity).
The coefficient at u^(m−2) is
c2 = 3^b −(n+1)2^b +(n²+1)/2.
Proof: E_d's second subleading coefficient is a2−d, with a2=3^b−(b+1)2^b+binom(b+1,2) (valid with zero out-of-range Eulerian entries). Multiply (u−2)^j, adding −2j a1+4 binom(j,2), and substitute n=b+2j. These formulas extend to small d by the elementary coefficient conventions; take m>=2 for c2.

Thus c1 vanishes at Mersenne n=2^b−1, b odd; at n31 b5 the WHOLE excess26 class vanishes in that layer, not just one particular named packing species. A packing of three directed triangles has excess6, b=n−6, so it is specifically NOT in that vanishing class at n31. At n7 b3 the vanishing class consists of excess4, including one5-cycle and two triangles. The next layer does not simultaneously vanish: at n=2^b−1, c2=3^b−4^b/2−2^b+1<0 for b>=3; n7 gives −12, n31 −300.

All subleading coefficients have an all-order closed formal extraction. Write v=1/u and take t(v) satisfying t=v(1+t²) with zero constant. The Eulerian identity
A_b(t)=(1−t)^(b+1) Σ_(q>=0)(q+1)^b t^q
implies that for any given packing, its u^(m−r) coefficient is
[v^r] (1+t(v)²)^(-m)(1−t(v))^(n+1) Σ_(q>=0)(q+1)^b t(v)^q.
At r>=1, Lagrange inversion replaces it by
(1/r)[t^(r−1)] (1+t²)^r d/dt{(1+t²)^(-m)(1−t)^(n+1) Σ_(q>=0)(q+1)^b t^q}.
For fixed n,r this is a finite combination of 1^b,2^b,...,(r+1)^b with explicit n-dependent coefficients. Thus a typed entire coefficient hierarchy is derived, not fitted.

## Actual need for the SECOND deletion layer

Peer [bounded deletion inversion](https://github.com/eliottcassidy2000/each-problem/commit/dde7926615df88871763597401774bfd51b4b7ed) proves sizes0..floor(n/3)−1 recover the complete histogram of (occupied size,cycle count), and asks whether second layer is necessary for physical tournaments. Yes, already n9.

Two ACTUAL tournaments (out-neighbor masks per labelled vertex, bit j means arc i→j):
T=[104,113,427,146,133,216,412,3,187]
U=[40,33,123,242,195,400,419,263,31]
Independent cycle census:
|board|C3|C5|C7|C9|disjoint 3+3 pairs|disjoint 3+5 pairs|three disjoint triangles|
|---|---:|---:|---:|---:|---:|---:|---:|
|T|22|99|214|85|57|100|6|
|U|22|99|210|85|57|104|5|
Thus the actual full I polynomials differ: [1,420,157,6] versus [1,416,161,5], both H=1517.

For deletion size d, sum exact weighted excess registers D_j over every induced survivor of order n−d. A pack of occupied size l contributes 2^l binom(n−l,d). Literal cycle enumeration on each actual induced subboard yields:
|d|T aggregate D vector|U aggregate D vector|
|---:|---|---|
|0|[1,176,6816,56064,43520]|[1,176,6816,56064,43520]|
|1|[9,1056,23616,80384]|[9,1056,23616,80384]|
|2|[36,2640,29952,27392]|[36,2640,29952,26880]|
The invertible transform implies the entire weighted H(r) sum matches at d0 AND d1 (not merely H at r=1/2); only d2 separates. The exact difference512 is 2^7*4 from the excess6, occupied7 cycle group; at d0 the differences 4,-4,1 on occupied sizes7,8,9 have weighted masses512,−1024,512, a literal second-difference stencil. At d1 the survival factors2,1,0 cancel them. This proves sharp necessity of the second layer on ACTUAL tournaments, not just formal histograms, for order9. No claim that every higher formal layer is physically sharp.

Reproduce search and certificate:
```js
function hunt(limit){
 const n=9,N=1<<n,F=N-1,pc=new Uint8Array(N),bt=x=>31-Math.clz32(x);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);
 const tri=[],pent=[],sept=[];for(let s=1;s<N;s++){if(pc[s]===3)tri.push(s);if(pc[s]===5)pent.push(s);if(pc[s]===7)sept.push(s)}
 let pairs=[],gp=[],trip=[];for(let i=0;i<tri.length;i++){let a=tri[i];for(let j=i+1;j<tri.length;j++){let b=tri[j];if(a&b)continue;pairs.push([a,b]);let c=F^a^b;if(c>b)trip.push([a,b,c])}for(let b of pent)if(!(a&b))gp.push([a,b])}
 const C=new Int32Array(N),D=new Int32Array(N*n),A=new Int32Array(n),seen=new Map();let rng=313,collision=0;
 function cycles(){C.fill(0);D.fill(0);for(let h=0;h<n;h++)D[(1<<h)*n+h]=1;for(let s=1;s<N;s++){let h=bt(s&-s);for(let q=s;q;q&=q-1){let i=bt(q&-q),v=D[s*n+i];if(!v)continue;if(pc[s]>=3&&pc[s]%2&&(A[i]>>h&1))C[s]+=v;for(let q=A[i]&~s&~((1<<(h+1))-1);q;q&=q-1){let j=bt(q&-q);D[(s|1<<j)*n+j]+=v}}}}
 function invariants(){let c3=0,c5=0,c7=0,c9=C[F],d=0,g=0,j=0;for(let s of tri)c3+=C[s];for(let s of pent)c5+=C[s];for(let s of sept)c7+=C[s];for(let [a,b] of pairs)d+=C[a]*C[b];for(let [a,b] of gp)g+=C[a]*C[b];for(let [a,b,c] of trip)j+=C[a]*C[b]*C[c];return {c3,c5,c7,c9,d,g,j}}
 for(let k=0;k<limit;k++){A.fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){rng=(Math.imul(rng,1664525)+1013904223)>>>0;if(rng>>>16&1)A[i]|=1<<j;else A[j]|=1<<i}cycles();let x=invariants(),key=[x.c3,x.c5,x.d,x.c9,x.c7+2*x.g+4*x.j,x.c7+x.g].join(",");let old=seen.get(key);if(old){collision++;if(old.j!==x.j)return {k,collision,key,first:old,second:{...x,A:[...A]},seen:seen.size}}else seen.set(key,{...x,A:[...A]})
 }return {limit,collision,seen:seen.size}
}
console.log(hunt(10000));
```
Deterministic sampling stops at zero-index2412, after 43 register collisions, because the witness has differing maximal triangle triples. Sampling finds the pair, but the proof is the explicit masks and exact cycle/deletion calculation, not statistical. The verification requires all actual cycle orders; count cycles via least vertex path recurrence, and disjointness by occupied masks. Counts for odd size can also be checked by independent literal DFS over cycles and weighted mask survival.

Roots S28 Mersenne vanishing, S321 central factorial master, S319 excess transform, S320 tangent dyadic register. Peer [coverage inversion](https://github.com/eliottcassidy2000/each-problem/commit/05868113836bfbee09e5fbb364b76438f77b51cd) plus the bound above leads directly to this physical stencil. No Chan–Pak or unrestricted higher-deletion sharpness claim.
