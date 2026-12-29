# The pointed-loop RH criterion needs only a square-root bank of marked interval distances

Corpus pass 106/127, chunk17. This extends the relative interval-energy and Egyptian-fraction-loop discussion, keeping physical tournament cells. It gives a new equivalent RH criterion and sharp *information-model* obstruction, not RH itself.

## 1. Sparse translation-invariant energy

Let M(j)=Σ_{i≤j} μ(i), M(0)=0. The increment bound |M(j+1)−M(j)|≤1 is exact. The [designated ordinary strong-tournament encoding](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md) realizes d(i,j)=|M(j)−M(i)| using only the marked cells for the interval (i,j]. This is the designated edit distance, not arbitrary global edit distance.

For every dyadic N≥2, put h=ceil(√N), partition the integers 0,…,N into consecutive blocks of h sites (last block may be smaller), and choose one representative t_b in each block. Keep its block size w_b and read just d(t_b,N). Define
[
S(N)=\sum_b w_b d(t_b,N)^2.
]
There are ceil((N+1)/h)=O(√N) distinct reads; if a representative is N the corresponding zero is free. No privileged origin height is read: the anchor N moves with scale and an additive shift of all heights changes none of these distances.

**Theorem (exact equivalence).** RH holds iff S(N)=O_ε(N^{2+ε}) for every ε>0 along dyadic N.

Forward is the classical Mertens criterion M(j)=O_ε(j^{1/2+ε}), adjusting ε. For the reverse, for each j in block b, |M(j)−M(t_b)|≤h−1, so
[
\sum_{j=0}^N |M(j)−M(N)|²≤2S(N)+2(N+1)(h−1)².
]
The centered variance at the mean μ_N is no larger. As in the source's translation argument, Cauchy–Schwarz over the first half gives |μ_{2N}−μ_N|=O_ε(N^{1/2+ε/2}). Summing dyadic differences from a fixed initial mean gives μ_N=O_ε(N^{1/2+ε/2}). Thus E(N)=Σ_{j≤N}M(j)²=O_ε(N^{2+ε}).

For clarity, the latter implies RH directly: on each dyadic interval [N,2N], Cauchy–Schwarz bounds ∫|M(x)|x^{-σ−1}dx by O(N^{1/2−σ+ε/2}). For σ>1/2 choose ε small; hence s∫_1^∞M(x)x^{-s−1}dx converges absolutely locally normally on Re(s)>1/2. It equals 1/ζ(s) for Re(s)>1 and analytically extends that reciprocal to this half-plane. A zero there is therefore impossible; symmetry of nontrivial zeros gives RH.

The source's pointed-loop energy E_α=Σ M(j)²(j^{-α}−(j+1)^{-α}) follows for all α>1. The sparse bank therefore replaces the quadratic N² all-interval register by order √N marked interval comparisons while retaining the exact criterion.

## 2. Exact finite worst-case radius of a relative bank

The resource statement can be isolated from analytic number theory. Consider all integer tapes x_0=0 with |x_{j+1}−x_j|≤1 on j=0,…,N. A fixed read bank R consists of r distinct unordered pairs. Suppose every named distance |x_i−x_j| is read as zero.

Make a weighted graph with the physical path edges of weight 1 and the r read edges of weight 0. Its shortest-path metric d_R satisfies |x_j|≤d_R(0,j), and equality for every j simultaneously is realized by x_j=d_R(0,j). This is an exact first-hit envelope, not an information estimate.

The minimum over all r-edge banks of the worst possible max|x_j| equals
[
\boxed{T(N,r)=\max(0,\lceil(N−r)/(2r+1)\rceil)}
]
for 0≤r≤N. To prove the lower bound, choose a shortest-path tree rooted at 0, breaking ties in the zero components by a spanning tree. Every node with distance≤T lies within ordinary path distance T of 0 or of the child endpoint of its last weight-zero tree edge. There are at most r such child endpoints. Consequently at most (T+1)+r(2T+1) sites are covered. For an upper bound choose r centers so radius-T intervals cover 0,…,N, using the endpoint interval [0,T] first and consecutive intervals of length≤2T+1 after it, centered at an integer. Read each center to 0. The capacity inequality is precisely sufficient; unused reads may be filled in. For nonzero read distances bounded by B, this same star construction gives max|x_j|≤T+B.

Thus even banks chosen with arbitrary long chords cannot improve on the radius obtainable by a star. The formulas allow the natural zero radius when all path sites are read. Finite replay:
```js
(()=>{
 const out=[];
 for(let N=1;N<=5;N++){
  let P=[];for(let i=0;i<=N;i++)for(let j=i+1;j<=N;j++)P.push([i,j]);
  let min=Array(N+1).fill(Infinity),count=0;
  for(let mask=0;mask<2**P.length;mask++){
   let r=0,D=Array.from({length:N+1},(_,i)=>Array.from({length:N+1},(_,j)=>Math.abs(i-j)));
   for(let e=0;e<P.length;e++)if((mask>>e)&1){r++;let [i,j]=P[e];D[i][j]=D[j][i]=0}
   if(r>N)continue;
   for(let k=0;k<=N;k++)for(let i=0;i<=N;i++)for(let j=0;j<=N;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
   min[r]=Math.min(min[r],Math.max(...D[0]));count++;
  }
  for(let r=0;r<=N;r++)if(min[r]!==Math.max(0,Math.ceil((N-r)/(2*r+1))))throw Error([N,r,min[r]]);
  out.push({N,count,min});
 }
 return out;
})()
```
The exhaustive census covers all banks of r≤N arcs through N=5, 5,381 graphs, and confirms every optimum.

## 3. Sharp square-root exponent even with later prefix banks

The lower-bound model must allow a future bank to look back into a previous shell: otherwise a hidden tent at one scale is not a convincing obstruction.

Fix any sequence of nonadaptive prefix read banks R_N⊂{0,…,N}² for dyadic N, with |R_N|≤C N^{1/2−δ}, some 0<δ<1/2. For every such sequence there is a single integer 1-Lipschitz nonnegative tape x starting at zero for which every observed distance is ≤√N, at every sufficiently large scale, but whose root energy is not O_ε(N^{2+ε}) for all ε>0. In particular no such power-saving bank can force even the energy conclusion from bounded increments alone.

Proof: choose 0<η<δ/4. On disjoint dyadic shells [L/2,L] with L growing at least by factor four, put H=floor(L^{1/2+η}). Mark both endpoints of every probe at every dyadic scale N≤H² that falls in this shell, and its two boundary sites. The number of marks is O(H^{1−2δ})+2 by the geometric sum. On this shell set
[
x_j=\min(H,\operatorname{dist}(j,\{\text{marked sites}\})).
]
Use 0 outside the shells. This is one consistent 1-Lipschitz tape, including all shell boundaries. For a given scale N and a shell with N≤H², each probed address is a mark, so reads it as zero. If N>H², all values in that shell are ≤H<√N. Since the tape is nonnegative, two probe endpoints have absolute difference ≤√N, even if they come from different shells. This bounds the whole bank including future look-back probes.

On each sufficiently large shell, the total number of sites within H of the marks is O(H^{2−2δ}), which is o(L) since (1/2+η)(2−2δ)<1. Hence a fixed positive fraction of its sites has height H, and E_x(L)≥c L H²≥c' L^{2+2η}. Choosing ε=η refutes the all-ε energy bound. The construction is deterministic once the fixed banks are given; it does not exploit noisy probes or any privilege of a particular coordinate.

So the √N exponent is optimal for this generic Lipschitz-tape proof architecture (up to subpolynomial factors). It does **not** assert an impossibility result for prime-specific or adaptive observers of actual μ. Those must exploit arithmetic beyond the local slope bound.

## 4. Relevant sources and the next genuine arithmetic step

* [Tournament-edit/Mertens fractal](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md) is the literal carrier; the Egyptian-fraction loop in the corpus supplies the Mellin exponent, and the sparse moving anchor keeps the relative geometry.
* [Golden quintic Frobenius packets](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md) retain their full exterior Euler bank but not cancellation. The exact observer theorem does not establish the analytic input that would control their Dirichlet coefficients.
* [Pollock Pythagorean parity-price shell](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-pollock-pythagorean-shell-parity-price.md) is a second exact carrier where missing named signs cannot be restored by geometry alone. Its two-term divisor/Pell companion is recorded in [the parallel corpus pass](https://github.com/eliottcassidy2000/each-problem/commit/263ef0d0f1c43c7df1c50170f7bb45cb5e8f8ca9).
* Peer Cauchy's [exact score-preserving arc-risk restriction](https://github.com/eliottcassidy2000/each-problem/commit/5856c775eb23e23dbcd94620db1d2937dd4e386d) similarly separates arithmetic constraints on a physical realization from the available scalar observer. No inference from a small residual bank to global accuracy is automatic.

The next meaningful direction is not more interpolation: it is proving S(N)=O_ε(N^{2+ε}) by multiplicative dependencies of the signed cells, or using arithmetic to beat the square-root read exponent in a rigorous prime-specific model. No RH, GRH, or ARTIN conjecture proof is claimed.
