# S67j transfer: complete binary rank spectrum of every odd abelian Cayley tournament

Source [Opus S67j](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), index224/raw225, pass488. The archived Paley7 binary adjacency rank is off by one: the literal row code is [7,4,3], its even subcode is [7,3,4]. The precise correction comes from a more general rank-distribution theorem that uses no Paley assumptions.

## All ranks, all odd abelian Cayley groups

Let G be finite abelian of odd order n=2m+1. A skew step set S chooses exactly one from each nonzero antipodal pair. Write f=Σ_(s∈S) s in the group algebra F2[G]; let A be its adjacency (regular translation matrix), with rank over F2. Define r_d=ord_d(2) and a_d=#characters of G of exact order d (equal to φ(d) if G is cyclic). Call order d **self-inverse** when −1 belongs to <2> modulo d; otherwise call it paired. Then the complete rank generating polynomial for all 2^m skew step sets is
```
Σ_S t^rank(A_S)
= t^(m mod2)
  ∏_(d>1 self-inverse) [2^(r_d/2) t^r_d]^(a_d/r_d)
  ∏_(d>1 paired) [2 t^r_d + (2^r_d−2)t^(2r_d)]^(a_d/(2r_d)).
```
Proof: since n is odd, the character Fourier transform diagonalizes the group algebra over an algebraic closure and descends to a product of finite fields by Frobenius orbits. The skew equation f+f^*=Σ_(g∈G)g+1 in F2[G] becomes, for a nontrivial character χ, F(χ)+F(χ^(-1))=1. On the trivial factor choose F(1)=m mod2. This choice forces the coefficient at the identity to be zero: all nonidentity antipodal pairs sum to 1, so augmentation=m+f(0). Thus every solution of these independent local field equations is exactly one physical skew word after inverse Fourier transform, not merely a spectral relaxation.

A Frobenius orbit of characters of order d has size r_d. If self-inverse, inversion is Frobenius to the power r_d/2; the local equation is the degree-two trace to F_(2^(r_d/2)) equal to 1. There are precisely 2^(r_d/2) choices, all nonzero, and the entire r_d-dimensional irreducible module contributes rank. For two distinct inverse orbits, the first field value a can be arbitrary in F_(2^r_d); the other is 1+a (after consistently marking the inverse root). Exactly a=0,1 give just one nonzero factor, rank r_d, and the remaining 2^r_d−2 give rank 2r_d. All factors are independent. Multiplying proves the theorem, including its attainability claim.

Hence
```
rank_min = m+(m mod2) + 1/2 Σ_(d>1 self-inverse) a_d,
number of minimizers = 2^[ Σ_self a_d/2 + Σ_paired a_d/(2r_d)].
```
A uniform skew word's rank deficiency from maximal rank n−1+(m mod2) is the sum of independent Bernoulli increments r_d with chance 2^(1−r_d), one increment per marked inverse orbit pair. Thus its mean deficiency is Σ_paired a_d/2^r_d and its variance is Σ_paired r_d a_d 2^(−r_d)(1−2^(1−r_d)). Trivial and self-inverse modes never fluctuate. In particular for prime p with even ord_p2 every skew Cayley tournament has full feasible rank; for odd ord_p2 the entire support and histogram is the binomial law with r=ord_p2 and m/r independent increments. The exceptional character dimension here is the actual binary code dimension, not the complex spectral determinant.

### Cyclic positive order strata, Fermat comparison

For cyclic odd n, a divisor d is self-inverse iff all its prime factors have the same strictly positive 2-adic valuation of ord_p2. Indeed on a prime power the order's 2-part is unchanged by lifting (the extra factor is odd); since units are cyclic, the exponent for −1 must be congruent to half the order. Such congruences are compatible precisely when the 2-parts coincide and are positive, by taking that half-power times an odd common multiple of the odd order parts. Partition n into disjoint prime-power factors n_a by a=v₂(ord_p2), a≥0. Then
```
rank_min = m+(m mod2) + 1/2 Σ_(a>0) (n_a−1).
```
This retains the actual conductor, not just the total rank. In particular the absolute regular minimum m+(m mod2) is attainable in skew cyclic tournaments exactly when ord_p2 is odd for every p|n. If n is a squarefree product of distinct Fermat primes p_e=2^(2^e)+1, then ord_(p_e)(2)=2^(e+1); all positive strata are distinct, only divisors consisting of one prime are self-inverse. Therefore the exact minimum is m+(m mod2)+Σ_(p|n)(p−1)/2. This complements [the multiplier-free constructibility theorem](https://github.com/eliottcassidy2000/each-problem/commit/91167ba04d733b07970dd23bd996c9cc0c2f1a38) but cannot distinguish the known Fermat primes from any hypothetical sixth one.

## Minimum rank and Paley code correction, with the integral Smith form

In every regular odd-order tournament the even-weight subspace W of F2^n is nondegenerate alternating under dot product. It is A-invariant, and Aᵀ=I+A on W. Hence rank(A|W)≥m. Equality iff the two kernels of A and I+A are complementary, i.e. iff A²=A on W, equivalently on the full space. In a cyclic skew tournament this says 2S=S exactly, by the group algebra Frobenius. In any regular tournament of odd order it equivalently says that every directed arc belongs to an even number of directed triangles (the reverse two-step entry is zero mod2, and A²+(Aᵀ)²=I+J from commutation and A+Aᵀ=I+J). This is a physical incidence criterion.

For every doubly regular tournament n≡3 mod4, put m=(n−1)/2 and D=(n+1)/4. Its ordinary integer adjacency has row sum m and AAᵀ=DI+(D−1)J. Its **full integral Smith normal form** is
```
diag(1 repeated m+1, D repeated m−1, mD).
```
Proof: determinant magnitude is m D^m. At every local prime ℓ dividing this value, n is a unit (gcd(n,mD)=1), so separate the constant line, scalar m, from the integral zero-sum sublattice. On the latter Aᵀ=−I−A and A²+A+DI=0. If ℓ|D the quadratic has the distinct mod-ℓ roots 0,−1, which lift to local roots with valuations vℓ(D),0. Their eigensummands split integrally by the unit root difference, each of rank m by the complex spectrum (the two conjugate roots each occur m times). If ℓ|m then ℓ∤D, so A on the zero-sum lattice is invertible and the sole exponent comes from constant line. No other primes occur. Sorted primary factors therefore give the displayed form. This proof does not require the Cayley construction.

In particular Paley p≡3 mod8 has full binary rank p; Paley p≡7 mod8 has rank (p+1)/2, with the even subcode of rank (p−1)/2. Its row parity extension is self-dual and doubly even: original row weight m is odd, intersections (p−3)/4 are odd, hence adding a single 1 to every row makes all dot products zero and weights divisible by4. Dimension is half the length. This is the classical extended binary QR code mechanism (the archived p7 simplex is the **even subcode**, while p23 is the known Golay pair). No new claim about their minimum distances or classification follows. More generally any minimum-rank regular tournament of order n≡7 mod8 gives the same self-dual doubly-even conclusion by the even-triangle condition and common-neighbor parity, whether or not Cayley. At order n≡1 mod8 the even row code is already doubly even and self-orthogonal of dimension m, and adjoining an all-one word in length n+1 (zero parity bit on existing rows) gives a self-dual code but not doubly even.

## Exact finite replay

46,094 literal skew step sets were checked against the product formula: cyclic n=3,5,...,29 (32,766 choices) and C3²,C5²,C3×C7,C3³ (13,328 choices). Examples:
- n15: 16 rank-11,112 rank-15; all other ranks impossible.
- n21: 8 rank-11,24 rank-14,248 rank-17,744 rank-20.
- n23: 2 rank-12,2046 rank-23.
- C3³: all 8192 rank-27.
The full polynomial proves all sizes and all odd finite abelian groups; exhaustive checks are not the proof.
```js
function order(l){let d=1,a=2%l;while(a!==1){a=2*a%l;d++}return d}
function self(l){let a=2%l;while(a!==1){if(a===l-1)return true;a=2*a%l}return false}
function gcd(a,b){return b?gcd(b,a%b):a}
function phi(l){return Array.from({length:l-1},(_,i)=>i+1).filter(a=>gcd(a,l)===1).length}
function bound(n){let m=(n-1)/2,b=m+(m%2);for(let l=3;l<=n;l+=2)if(n%l===0&&self(l))b+=phi(l)/2;return b}
function rank(A,n){let basis=Array(n).fill(0),r=0;for(let v of A){while(v){let i=31-Math.clz32(v);if(!basis[i]){basis[i]=v;r++;break}v^=basis[i]}}return r}
function census(n){let m=(n-1)/2,min=n,H={},w=[];for(let mask=0;mask<2**m;mask++){let a=0;for(let j=0;j<m;j++)a|=1<<(mask>>j&1?j+1:n-j-1);let A=Array(n).fill(0).map((_,i)=>((a<<i)|(a>>>(n-i)))&((1<<n)-1)); // shift n<30
 let r=rank(A,n);H[r]=(H[r]||0)+1;if(r<min){min=r;w=[]}if(r===min)w.push(mask)}return [n,bound(n),min,w.length,w.slice(0,12),H]}
for(let n=3;n<=29;n+=2)console.log(census(n));
function countOrders(dim){let N=dim.reduce((a,b)=>a*b,1),H={};for(let i=1;i<N;i++){let z=i,o=1;for(let d of dim){let a=z%d;z=(z-a)/d;let b=d/gcd(a,d);o=o*b/gcd(o,b)}H[o]=(H[o]||0)+1}return H}
function conv(A,B){let C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];return C}
function expected(dim){let n=dim.reduce((a,b)=>a*b,1),m=(n-1)/2,H=countOrders(dim),P=m%2?[0n,1n]:[1n];for(let [s,c] of Object.entries(H)){let l=+s,r=order(l);if(self(l)){let a=Array(r+1).fill(0n);a[r]=2n**BigInt(r/2);for(let i=0;i<c/r;i++)P=conv(P,a)}else{let a=Array(2*r+1).fill(0n);a[r]=2n;a[2*r]=2n**BigInt(r)-2n;for(let i=0;i<c/(2*r);i++)P=conv(P,a)}}return Object.fromEntries(P.map((a,i)=>[i,a]).filter(([i,a])=>a!==0n).map(([i,a])=>[i,Number(a)]))}
function abel(dim){let n=dim.reduce((a,b)=>a*b,1),V=Array.from({length:n},(_,i)=>{let z=i;return dim.map(d=>{let a=z%d;z=(z-a)/d;return a})}),to=v=>v.reduceRight((a,x,i)=>x+dim[i]*a,0),plus=(a,b)=>to(V[a].map((x,i)=>(x+V[b][i])%dim[i])),neg=a=>to(V[a].map((x,i)=>(dim[i]-x)%dim[i])),D=V.map((_,i)=>i).filter(i=>i&&i<neg(i)),T=V.map((_,a)=>V.map((_,b)=>1<<plus(a,b))),H={};for(let mask=0;mask<2**D.length;mask++){let S=D.map((d,i)=>mask>>i&1?d:neg(d)),A=T.map(row=>S.reduce((a,b)=>a|row[b],0)),r=rank(A,n);H[r]=(H[r]||0)+1}return H}
for(let n=3;n<=29;n+=2){let a=census(n).at(-1),b=expected([n]);if(JSON.stringify(a)!==JSON.stringify(b))throw Error([n,a,b]);}for(let dim of [[3,3],[5,5],[3,7],[3,3,3]]){let a=abel(dim),b=expected(dim);if(JSON.stringify(a)!==JSON.stringify(b))throw Error([dim,a,b]);console.log([dim,a])}
console.log("all rank histograms checked");
```

Three archive lenses: [frozen-flow prime codes](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/frozen_flow_torus_knots_prime_codes_20261130/README.md) distinguishes even subcode and constant line; [even-graph incidence](https://github.com/eliottcassidy2000/math/commit/be630f5abea23a15a40da59770474d9003958c43) highlights the actual binary cycle relation; [prime-power bias audit](https://github.com/eliottcassidy2000/math/commit/508c47d3f1ccc58b9c5149eb681e3de28f18879f) marks local orders before combining. The [Demjanenko Smith factors](https://github.com/eliottcassidy2000/each-problem/commit/98092626ac386acc9b89a1ee96f18ab86190bf82) concern a different integer matrix; neither observer determines general Hamilton maxima, homology, or the existence of a sixth Fermat prime.
