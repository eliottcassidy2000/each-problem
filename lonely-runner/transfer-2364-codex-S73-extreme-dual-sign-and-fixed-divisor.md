# Transfer 2364 — exact sign rigidity and prime fixed-divisor tariff of discrete moment certificates

Historical [S73 signed Tanner/dessin audit](https://github.com/eliottcassidy2000/math/commit/024ad64d70093797feb57980893d3910c0667022), [source HYP-2748](https://github.com/eliottcassidy2000/math/blob/024ad64d70093797feb57980893d3910c0667022/05-knowledge/hypotheses/HYP-2748-lrc14-signed-tanner-dessin-weak-regularity.md), [actual audit script](https://github.com/eliottcassidy2000/math/blob/024ad64d70093797feb57980893d3910c0667022/04-computation/lrc14_tanner_dessin_weak_regular_codex_s73.py). The source's K8/K9/K11 signed binomial supports admit exact universal formulas, separating structural sign, tight-root geometry and arithmetic scale. These are abstract moment certificates, not physical-row moment premises.

## 1. Extreme polynomials and exact forced orientation
For 0≤r≤M, consider the polyhedron of real polynomials g of degree≤r with g(0)=1 and g(t)≥0 at every integer t=1,...,M. Write g(t)=Σ_{j=0}^r y_j binom(t,j). Every extreme point has exactly r distinct roots in {1,...,M}: the normalized affine space has dimension r, active constraints at distinct nonzero grid points are independent by the Vandermonde matrix after factoring t from its homogeneous directions, and fewer than r cannot isolate a vertex. Conversely r zeros determine a unique feasible polynomial and give a vertex. Since g(0)=1, sign changes at its simple positive roots require consecutive pairs of roots (no intervening integer between the first and second root of each pair). If r is odd, the final unpaired root must be M. Thus the extreme root lists are exactly adjacent disjoint pairs, and an additional terminal root when r is odd. This is the usual discrete moment LP root mechanism.

The useful new signed refinement is that **every coefficient y_j is nonzero with sign (−1)^j**, for every extreme point and all M,r. Indeed write the roots a1<...<ar, so a_i≥i, and multiply the factors (1−t/a_i) in increasing order. The identity t binom(t,j)=j binom(t,j)+(j+1)binom(t,j+1) gives the exact coefficient recurrence
```
y'_j = (1−j/a_i)y_j − (j/a_i)y_(j−1).
```
For j<i the two terms have the same required alternating sign; 1−j/a_i>0. The new leading binomial coefficient is −i y_(i−1)/a_i, nonzero with the next sign. Induction starts at y0=1. This explains the alternating signed half-arc pattern algebraically rather than inferring it from a dessin or Tanner graph.

For r=2k the number of extreme certificates is binom(M−k,k) (k disjoint adjacent pairs on an M-site path). For r=2k+1 it is binom(M−1−k,k) (pairs on the first M−1 sites and terminal M). Across all r the total number is F_(M+2), where F0=0,F1=1, because the two path matching counts are F_(M+1) and F_M. Equivalently the degree generating polynomial obeys C_M(z)=C_(M−1)(z)+z² C_(M−2)(z), C0=1,C1=1+z. This is a literal finite matching/Fibonacci register, not the separate general tournament odd-cycle packing theorem.

## 2. General signed support automorphisms
The support graph of any such degree-r extreme point has rows j=0..r, atoms t=0..M, and edge j≤t. Row degrees M+1−j are distinct, so every side-preserving support automorphism fixes each row. The atom degrees are t+1 up to r and r+1 thereafter; only atoms t≥r are twins. Hence the support automorphism group is S_(M−r+1), and the number of edge orbits is Σ_{j=0}^r(r−j+1)=(r+1)(r+2)/2. For any row-uniform sign assignment the edge orbits cannot mix signs; that part of HYP-2748 is a structural Ferrers fact, not evidence for weak regularity or an LDPC phenomenon. The extreme-root sign theorem above is the extra oriented information.

For the **weighted** binomial matrix with nonzero y_j, if r≥1 then row j=1 distinguishes every tail atom by its integer coordinate even after unweighted twins merge. Thus the side-preserving exact weighted automorphism group is trivial. The unsigned graph and even its alternating row signs cannot recover the coefficients or the pointwise margin: different extreme polynomials of the same degree give identical signed support; a freely chosen alternating coefficient bank can also violate positivity (take y0=1,y1=−2, other nonzero coefficients alternating, then g(1)=−1). The bound uses actual weights and generated moment premises.

## 3. Exact arithmetic scale and prime trie
Let P(t)=∏_(i=1)^r(a_i−t) and D=P(0)=∏a_i. Then g=P/D. Its y_j are Δ^jP(0)/D. Let d be the fixed divisor gcd{P(t):t∈Z}. The Newton difference matrix on t=0,...,r is integral unipotent triangular, so
```
d = gcd(P(0),...,P(r)) = gcd(Δ^jP(0):0≤j≤r),
minimal positive integer scale for all y_j = D/d.
```
In particular d divides r! because Δ^rP=(−1)^r r!, and d divides D. Prime powers above r cannot be absorbed by this fixed divisor.

For each prime ℓ the exact fixed-divisor valuation is the minimum over residue paths of
```
v_ℓ(d)=min_t Σ_(h≥1) # {i:a_i ≡ t mod ℓ^h}.
```
This follows by adding valuations of the linear factors. It is an exact rooted residue-trie optimization: at each digit choose a child, pay its number of marked roots, then recurse until an empty child (all future cost zero). One need only consider depth exceeding v_ℓ(r!), since the minimal path has total cost at most that number. This converts a potentially huge rational scale into a named arithmetic valuation problem without evaluating unbounded t. The same formula is valid without adjacent-root pairing; pairing restricts which residue patterns actually occur. For primes >r there is always an empty first-level class. This is an actual finite certificate denominator, not an analogy with the unsigned dessin or a statement of physical extremality.

A related exact matrix read is the determinant of the square binomial evaluation matrix on any r+1 distinct integer labels 0≤t0<...<tr≤M:
```
det [binom(t_i,j)]_(i,j=0..r) = ∏_(i<j)(t_j−t_i) / ∏_(j=0)^r j!.
```
This follows by replacing the monic-polynomial basis with falling factorials scaled by j!. The consecutive first r+1 labels give a unimodular chart, whereas arbitrary named tight-root labels can introduce nontrivial lattice index; unweighted Ferrers support cannot measure it.

## 4. K8/K9/K11 and finite replay
The source's three duals are recovered exactly:
| dual | r | roots | D | fixed divisor | minimal scale | scaled y |
|---|---:|---|---:|---:|---:|---|
| K8 | 4 | 1,2,4,5 | 40 | 4 | 10 | 10,−10,10,−9,6 |
| K9 | 3 | 2,3,6 | 36 | 2 | 18 | 18,−13,8,−3 |
| K11 | 2 | 3,4 | 12 | 2 | 6 | 6,−3,1 |

The signed automorphism/orbit formulas give (6,15),(24,10),(120,6), matching the source. For all M≤14, enumeration of every degree and every feasible extreme root list yields **2,582** vertices altogether (sum F_(M+2)), each with the predicted strict signs and fixed divisor dividing r!. For M=6 the full exact scale census is:

| degree | scales, in lexicographic root-list order |
|---:|---|
| 0 | 1 |
| 1 | 6 |
| 2 | 1, 3, 6, 10, 15 |
| 3 | 2, 18, 36, 20 |
| 4 | 1, 10, 5, 5, 45, 15 |
| 5 | 6, 20, 6 |
| 6 | 1 |

An additional 8,634 exact prime-valuation checks compare the residue-trie result against the Newton fixed divisor. Independent proof audit confirmed the vertex characterization, sign recurrence, orbit counts, fixed-divisor formula and the exact three source normalizations.

```js
function G(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function fac(n){let a=1n;for(let i=2n;i<=BigInt(n);i++)a*=i;return a}function bin(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}function* subsets(n,k,B=[],i=1){if(!k){yield B;return}for(let j=i;j<=n-k+1;j++)yield*subsets(n,k-1,[...B,j],j+1)}function* roots(M,r){let k=r>>1,L=M-(r%2);for(let X of subsets(L-k,k)){let A=X.flatMap((x,i)=>[x+i,x+i+1]);if(r%2)A.push(M);yield A}}function fixed(A){let v=A.map(BigInt),P=t=>v.reduce((s,a)=>s*(a-BigInt(t)),1n),vals=Array.from({length:A.length+1},(_,t)=>P(t)),g=vals.reduce(G,0n),d=P(0),y=[];while(vals.length){y.push(vals[0]/g);vals=vals.slice(1).map((a,i)=>a-vals[i])}return {scale:d/g,y,g,d}}
let N=0;
for(let M=0;M<=14;M++)for(let r=0;r<=M;r++){
 let c=0;for(let A of roots(M,r)){
  c++;N++;let f=fixed(A);
  if(fac(r)%f.g||f.y.some((v,j)=>(j%2?-v:v)<=0n))throw Error("sign or divisor");
 }
 if(c!==bin(M-(r%2)-(r>>1),r>>1))throw Error("count");
}
if(N!==2582)throw Error("total");
function primes(n){return Array.from({length:Math.max(0,n-1)},(_,i)=>i+2).filter(p=>{for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true})}function vp(n,p){let k=0;while(n%BigInt(p)===0n&&n!==0n){n/=BigInt(p);k++}return k}function trie(A,p){if(!A.length)return 0;let M=new Map;for(let a of A){let d=a%p,b=Math.floor(a/p);if(!M.has(d))M.set(d,[]);M.get(d).push(b)}if(M.size<p)return 0;return Math.min(...[...M.values()].map(B=>B.length+trie(B,p)))} 
let checks=0;for(let M=0;M<=14;M++)for(let r=0;r<=M;r++)for(let A of roots(M,r)){let g=fixed(A).g;for(let p of primes(r)){if(vp(g,p)!==trie(A,p))throw Error("valuation");checks++}}
if(checks!==8634)throw Error("prime count");
```
The source's separate L7 finite-row issue has the direct width-14 two-far certificate in [2363](https://github.com/eliottcassidy2000/each-problem/commit/afbe04db29b777c0d8c76e78069b8dbc4af17437); higher far-count, broader core width, and unrestricted sector or lonely-runner claims remain separate.
