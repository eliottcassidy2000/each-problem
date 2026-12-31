# S94 transfer 558/5399 — exact periodic far-element tariff for the signed L_y functional

Source [klein 2026-07-02 S94](https://github.com/eliottcassidy2000/math/commit/6ca1996a607e9f6dcfd5a095befa4a87bdc4c21d), actual [rate script](https://github.com/eliottcassidy2000/math/blob/6ca1996a607e9f6dcfd5a095befa4a87bdc4c21d/04-computation/ly_far_element_rate_lemma_klein.py) and [sorry ledger](https://github.com/eliottcassidy2000/math/blob/6ca1996a607e9f6dcfd5a095befa4a87bdc4c21d/03-artifacts/drafts/lrc14-sorry-ledger-klein-S94.md) read. Logical index 2840/raw 2859. The archived rate uses 2*component_count*|A|/w per subset and explicitly samples spread<=12. We remove the infinite w-band for each fixed lower shape by a finite periodic boundary tariff. The remaining unbounded-shape claims are not solved.

## 1. Aggregate BEFORE integrating
Let E be a finite set of nonnegative integer rates including zero. For x outside its finitely many sector boundaries, M(x) is the set of missing sectors among 1,...,6 (sector j is [j/7,(j+1)/7)), and m(x)=|M(x)|. Define P(m)=1+Σ_r y_r binom(m,r) using any coefficients, including the signed S94 duals. Then
`L_y(E)= integral_0^1 P(m(x)) dx`.
Indeed J(A,E)=1 precisely for A contained in M(x) pointwise, so sum over |A|=r is binom(m,r).

Appending a new integer w fills exactly one previously missing sector iff floor(7 frac(wx))∈M(x). Write ΔP(m)=P(m)−P(m−1), and set ΔP(0)=0. Therefore the new integrand is P(m)−ΔP(m)1_{sector(wx) in M}. Its independent-phase average at a fixed x is P(m)−(m/7)ΔP(m), which equals the source damped functional 1+Σ_r y_r(1−r/7)S_r(E), by m binom(m−1,r−1)=r binom(m,r).

## 2. Exact reciprocal-clock boundary expansion
For any subset M define 1-periodic continuous primitive
`F_M(u)= integral_0^u (1_{floor(7t) in M}−|M|/7) dt` for 0<=u<=1, extending periodically. Values at 0 and1 are zero. Let V_M=−ΔP(|M|)F_M. Partition [0,1] at all sector boundaries of the old rates, into cells [b_i,b_(i+1)] with fixed masks M_i. Direct integration on each gives
`w (L_y(E∪{w})−L_y^inf(E)) = Σ_(internal i) [V_(M_(i−1))(w b_i)−V_(M_i)(w b_i)] = C_E(w).`
The endpoints 0,1 vanish because w is an integer. This is an exact signed boundary cancellation, not an error estimate. Breakpoints have denominator dividing Q=7*lcm(E\{0}) (take Q=7 if E={0}). Every V is periodic, hence C_E(w) depends ONLY on w modQ. Each map can be evaluated on rationals with no direct enumeration up to huge w.

In particular the remaining all-positive-integer-w test for a fixed E is finite EXACTLY:
- if L_y^inf(E)>cap, eventually fails;
- otherwise for each residue r with C_E(r)>0, check the smallest allowed w in that residue (e.g. w>max E);
- for C_E(r)<=0, the supremum in that residue is at most the damped value.
This replaces "some far threshold plus sweep" by a finite boundary-state computation. It does not bound E's own spread or justify an unrestricted cap theorem.

## 3. Exact tests and consecutive-base closure
For a base E and denominator Q, encode each cell in Q units. Take D common denominator of y_r, D P(m) integer. Compute
`D*7Q*V_M(u/Q) = −D ΔP(m) Σ_j (7·1_{j∈M}−m) clamp(u−jQ/7,0,Q/7)`.
All signed differences are integers. Directly integrate the union arrangement for E∪{w} on grid Qw (all sector endpoints integral), and independently compare w(L−Linf) with the signed boundary expansion. 792 exact comparisons over five base shapes and w<=180 (or two periods if smaller) all agreed. These include E=[0,1,2,3],[0,1,3,5],[0,2,3,5],[0,1,2,4,6],[0..7] with the actual row duals 8,9,10,11,9 respectively (identity works even when the dual row is not sized to the base).

Now all residues for consecutive bases E=[0..k−1], k=8,9,10,11, using the actual row k+1 dual and cap, were evaluated exactly. For each boundary reduce b_i=n/d and cache its signed jump at each w mod d. Add the cache entries over r modQ. For positive correction, evaluate smallest w>=k in residue r; negative corrections are bounded by Linf. Here are exact maxima OVER ALL integers w>=k:

| k | Q | damped L | min C | max C | max L (w) | cap |
|---|---:|---:|---:|---:|---|---:|
|8|2940|20698/46305|−12871/15435|3427/4410|26083/52920 (8)|1979/4004|
|9|5880|923/1764|−16673/17640|7139/8820|45253/79380 (9)|55/91|
|10|17640|482327/740880|−3977/5292|331/490|12049/17640 (10)|66/91|
|11|17640|28783/41160|−1459/2058|2311/3430|688/945 (12)|78/91|

All lie below their actual cap. At k=11 the largest row in this single-added-rate subfamily is w=12, not the consecutive w=11. This is a literal all-w theorem for these four fixed lower bases, not a general counterexample to an unexamined extremality claim. The 44,100 total residue checks require no floating point comparison. Rational arithmetic compares positive C/w by cross multiplication. Source verdict all remaining mathematics is decidable is too strong until unbounded lower shapes are independently controlled.

## 4. Archive and peer joins
- [S68 difference-set coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): finite difference coverage is not a complete topological criterion; here the actual boundary masks, not just number of components, carry the exact correction.
- [S69 finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): the first two Fourier grades agree while deeper profiles split; the exact tariff retains all relevant residues rather than a scalar spectrum.
- [S67e resonant transfer](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3): signed phase coherence changes the comparison even when a mean is fixed. The present C_E is a literal periodic finite register, not a Hamilton extremality or physical phase-independence theorem.
- Cauchy's [temporal switching tariff](https://github.com/eliottcassidy2000/each-problem/commit/56f76e3084b909d03824b017102f9b934ce48221) likewise first isolates the named breakpoint grids; the new boundary jump bank counts actual signed changes rather than charging every nominal boundary independently.

Next: prove that the reduced denominator cache depends on fewer marked lower-shape features or give an independent compactness argument for unbounded E. No unrestricted LRC, Collatz, or Chan–Pak proof.
