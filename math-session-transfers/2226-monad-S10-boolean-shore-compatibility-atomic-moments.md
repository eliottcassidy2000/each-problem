# Transfer 2226: exact retained compatibility bit and sharp domain-dependent atomic moment thresholds

Actual [S10 source](https://github.com/eliottcassidy2000/math/commit/7825d0236c0005c12a4cdf9c38fc4c31956986f6) and [reflection](https://github.com/eliottcassidy2000/math/blob/7825d0236c0005c12a4cdf9c38fc4c31956986f6/07-reflections/the-moment-shadow-and-the-compatibility-wall-monad-s10.md), computation output and HYP-2530 read. The source identifies the (c3,c5)=(8,10) convex interior hole. We give the exact physical compatibility chart, strengthen the convex obstruction even after adding the integer disjoint-pair count, and price the moment address on three support domains. No implication for unrestricted Hodge or triangular-tower conjectures.

## 1. Complete physical chart in the six-site c3=8 fiber

For a tournament on six vertices, c3=20−Σ binom(d_v,2). Thus c3=8 gives Σd_v=15, Σd_v²=39. Convex minimization over six integers with sum 15 attains its minimum 39 only in the nearly-regular score multiset (2,2,2,3,3,3). Split the lower (L) and higher (H) score shores. Each three-vertex shore is transitive T or cyclic C. The cross binary matrix X recording L→H has row margins 2−d_L (internal scores) and column margins d_H. Internal score lists are (0,1,2) or (1,1,1).

- T/T: sorted rows have sums 2,1,0 and columns 0,1,2. The row of size2 fills the columns of sizes1 and2; the row of size1 fills the latter. Unique Ferrers chart.
- T/C or C/T: because one shore is cyclic, its margin ones determine a unique singleton choice up to cyclic rotation; each type is a single orbit.
- C/C: X is a permutation matrix. Quotient by the two C3 rotation groups on rows and columns leaves two double cosets (parities). The relative permutation parity is the retained compatibility bit even after keeping both shore types.

These are the entire five isomorphism types in the c3=8 fiber because shore degrees are intrinsically different. With lex-upper bit 1 oriented i→j for i<j, the five representative masks and exact values are:

| mask | L/H | c5 | D33 | H |
|---:|---|---:|---:|---:|
|280|T/T|8|2|41|
|344|T/C|11|1|43|
|345|C/T|11|1|43|
|408|C/C parity I|6|4|45|
|1332|C/C parity II|12|1|45|

D33 is the number of unordered disjoint directed-triangle pairs. H=1+2(c3+c5)+4D33. The orbit sizes on labeled vertices are respectively720,720,720,240,240, by counting shore choices and residual rotations. Independent direct cycle and subset DFS confirmed all counts. The finite calculation below checks the five masks without a full tournament census.

Let k be the number cyclic shores, b=1 iff both cyclic, and h the parity bit of the C/C orbit with c5=6 (zero elsewhere). The exact compatibility equations in this fiber are
c5=8+3k−2b−6h, D33=2−k+b+3h,
with k∈{0,1,2}, b=1 iff k=2, h∈{0,1}, 0≤h≤b. Every such k,b,h is realized. This is a constructive Boolean constraint, not a necessary PSD relaxation.

**Integer convex-hole strengthening.** The source suggests retaining D33; even the integer convex hull of (c3,c5,D33,H,k,b) does NOT cut the hole. The two C/C boards of masks408,1332 have c3=8,k=2,b=1 and identical H=45. Their convex mixture weights1/3,2/3 gives (8,10,2,45,2,1), ALL integers. No tournament realizes it, because the missing parity bit would need h=1/3. Thus fixing shore types, the integer disjoint-pair count and Hamilton count still does not make the linear moment shadow exact. It is the Boolean relative permutation bit that is indispensable in this physical chart.

```js
for(const z of [280,344,345,408,1332]){
 let a=Array(6).fill(0),k=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++,k++)if(z>>k&1)a[i]|=1<<j;else a[j]|=1<<i;
 let c3=[],c5=0,H=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let l=j+1;l<6;l++){
 let u=[i,j,l];if(u.every(v=>u.filter(w=>a[v]>>w&1).length===1))c3.push((1<<i)|(1<<j)|(1<<l));}
 for(let i=0;i<6;i++){function cycle(v,M,k){if(k===5){if(a[v]>>i&1)c5++;return}for(let j=i+1;j<6;j++)if(!(M>>j&1)&&(a[v]>>j&1))cycle(j,M|1<<j,k+1)}cycle(i,1<<i,1);function path(v,M){if(M===63){H++;return}for(let j=0;j<6;j++)if(!(M>>j&1)&&(a[v]>>j&1))path(j,M|1<<j)}path(i,1<<i)}
 let D=c3.filter(a=>c3.includes(63^a)).length/2;console.log(z,c3.length,c5,D,H)
}
```

## 2. Exact atomic moment uniqueness depends on the allowed support domain

The odd Faulhaber moment sequence is μ=Σ_{i=1}^n i δ_{i²}, with m_j=∫t^j dμ=S_(2j+1)(n). The largest moment index needed to uniquely identify μ among arbitrary finite positive Borel measures with the requisite finite moments is exactly:
- 2n on [0,∞);
- 2n−1 on the positive integers;
- n on the positive squares.

Here positive weights need not be integer. For sufficiency integrate a nonnegative polynomial whose zero set on the domain is exactly the intended nodes: ∏_{i=1}^n(t−i²)² in the continuous domain, (t−1)∏_{i=2}^n(t−i²)² on positive integers, ∏_{i=1}^n(t−i²) on positive squares (all further permitted nodes exceed n²). Their degrees are precisely the stated thresholds. The μ integral is zero, so any matching measure is supported on the same nodes. The first n moments then determine the n weights by invertible Vandermonde.

For sharpness use the barycentric null weights on distinct ordered x_0,...,x_{M−1}: w_i=1/∏_{j≠i}(x_i−x_j), annihilate powers through M−2 by Lagrange interpolation of those polynomials and leading-coefficient comparison. Signs alternate. In the continuous case interleave the n squares with n+1 additional nonnegative points (including before first and after last), M=2n+1; choose sign so new-node weights all positive and old negative weights are small enough not to erase old masses. This preserves every moment through2n−1. In the integer case insert a new integer just after each square (M=2n) and similarly perturb to preserve through2n−2. On squares add the next square, M=n+1; choose extra-node sign positive, then a sufficiently small perturbation retains old weights, and moments agree through n−1. All are genuinely different positive measures with finite support.

The full n×n Hankel determinant also has the closed factorial form
det(m_(i+j))_(0≤i,j<n) = n!·∏_{1≤i<j≤n}(j²−i²)² = (∏_{j=1}^n (2j−1)!)²/n!.
In fact the Hankel is V diag(1,...,n) Vᵀ and the Vandermonde product by each upper node j is (j−1)!·(2j−1)!/j!=(2j−1)!/j. Positivity is automatic, but the least moment budget needed to recover the address changes by an entire factor two depending on the physical domain. On an ordered discrete atomic bank with the first n permitted nodes occupied (e.g. primes), the same degree n theorem applies, with the next permitted node giving sharpness. This does not enforce integer weights, Bernoulli tower identities, or prime factor supply for arbitrary targets.

Three archival lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) emphasizes literal exclusions, [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) recovers amplitudes after retaining coordinates, [doubled-prime resonance](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) distinguishes a physical permitted support from an algebraic scalar. The five physical charts, determinants and all three moment thresholds were independently audited.
