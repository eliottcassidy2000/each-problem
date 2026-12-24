# All-prime, all-order context ideal in a central factorial basis
Archive pass 231: [S294 context 27](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session294_context_27_20261113/README.md). Its mod p³ evaluation/readout theorem extends to every prime power and halves the generic integer evaluation budget. This uses the inherited uniform module context formula I(f)=gcd_{k≥1}((k−1)! Δ^k f(0)) for odd-cycle packing parity polynomial f.

## Integral parity diagonalization
Let f∈Z[x], f(0)=0, have pure odd/even parity and degree n; h=ceil(n/2). Define
Q_j(x)=prod_{i=1−j}^{j−1}(x−i)=x prod_{i=1}^{j−1}(x²−i²),
P_j(x)=x Q_j(x).
Expand f uniquely as f=sum_{j≤h} c_j Q_j in odd case or c_j P_j in even case, with integral c_j because basis is monic triangular in parity powers. Put d_j=(2j−1)! in odd case and j(2j−1)! in even case. Then exact ideals are
raw(f)=gcd_j(c_j d_j)=gcd_{1≤j≤h} f(j),
context(f)=gcd_j(c_j d_j (j−1)!)=gcd_{1≤j≤h}((j−1)! f(j)).
These identities are over Z, not only at the prime 3. In particular one HALF-length physical evaluation register suffices to determine both content ideals (physical exterior probes themselves are the inherited triangular construction, not arbitrary f-value evaluations as tournament gadgets).

Proof: Q_j is shifted falling factorial of length 2j−1. For difference k≥1, Δ^k Q_j(0)=(2j−1)! binom(j−1,2j−1−k), where out-of-range binomial=0; it vanishes for k<j and at k=j equals d_j. For P_j use Δ^k(xQ_j(x))|_0=k Δ^(k−1)Q_j(1)=k(2j−1)! binom(j,2j−k), also supported k≥j and equals d_j at k=j. This is divisible by d_j: write l=2j−k, then k binom(j,l)=j[2binom(j,l)−binom(j−1,l−1)]. Thus the raw coefficient matrix is lower unitriangular after factoring column d_j. The context-difference matrix likewise after factoring column d_j(j−1)! since (k−1)!/(j−1)! is integral when k≥j. The first h rows give a unitriangular square matrix; remaining rows integral linear combinations of diagonal-coefficient entries, proving exact equality of gcd ideals.

For evaluation at j>=i, Q_i(j)=(2i−1)! binom(j+i−1,2i−1). P_i(j)=i(2i−1)![binom(j+i,2i)+binom(j+i−1,2i)], by the adjacent binomial identity. For j<i they vanish; at j=i the normalized entry is1. The evaluation matrices have the same triangular divisibility and same after weighting row j by (j−1)!, proving the two equalities. No periodicity or p-adic approximation required.

## Sharp cutoff at every prime and precision
Let V_j=v_p(d_j)+v_p((j−1)!) and J=max{j≤h:V_j<a}, with J=0 if empty. Since V_j nondecreasing, p^a divides context iff each of the first J weighted evaluations (j−1)! f(j) vanishes modulo p^a. Higher central coordinates automatically carry at least a factors. Sharp as a universal prefix test: if J≥1, the central basis polynomial of index J gives zero at every earlier j and fails divisibility at J. For fixed exact degree n and monic parity polynomial, existence of an abstract divisible polynomial is equivalent to V_h≥a: leading c_h=1 forces necessity, and Q_h/P_h itself attains sufficiency. This is an exact algebraic birth threshold, not physical tournament existence. All valuations computed by Legendre sums of floors; for odd p, a=3 the first possible odd degree is 2p+1 and even degree 2p+2 (j=p+1). Thus S294's first abstract p=3 degree7 follows from one factorial support threshold; the actual tournament degree8 still needs the archive's census.

The gap between raw and contextual valuations is the minimum of unequal factorial tariffs applied to the SAME central coordinate vector. This gives simultaneous diagonal registers with no recomputation of exterior permutations. Weighted and unweighted transformed images have exact index products of their diagonal coefficients (absolute integer lattice, not probability).

## Exact controls
6000 random integer parity polynomials, degrees1..40 (negative coefficients permitted). Calculated all finite differences over BigInt, both half-length evaluation gcds, and central expansion by triangular integer division. All six gcd calculations agreed. Includes zero polynomials with all gcds zero; divisibility convention standard.

## Three historical routes
- [opus:2026-03-21:S117](https://github.com/eliottcassidy2000/math/commit/fffdeb2fccdf8f59a3757105114b53fd3d1a8c1b): universal k-nacci reciprocal telescoping explains a special recurrence through a basis change; here central factorial telescoping halves the observer width for every parity degree. No identification of fugacity2 with a prime.
- [mac-mini:2026-06-18:S6](https://github.com/eliottcassidy2000/math/commit/aacc2f94332b6ab4f081aa257057f9d221ec2c78): primitive covolume versus scaled invariant. Here exact column scales d_j and d_j(j−1)! separate genuine lattice content from its extra excursion scale.
- [death-star:2026-07-19:S59e](https://github.com/eliottcassidy2000/math/commit/0d6fe1da4aa36f1a6c7b5bdc4e0faab7eccd7d9a): primorial tower rungs have composite-skip gates; our all-prime cutoff is factorial, with explicit valuation threshold rather than empirical first visibility.
- Gauss S200's quadratic selectable dyadic bank shrinks nominal observation complexity using actual precision order. Here an exact parity-diagonal basis cuts all-prime observation length in half and further truncates by the true factorial valuation. Neither supplies unrestricted exact target realization.

Chan–Pak remains open; physical context divisibility and abstract monic-degree existence are not positive single-context coverage.
