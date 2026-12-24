# S6179 — Uniform Pythagorean radical moments, norm lattice and quality-tail bound

Source: [ABC Pythagorean Fermat half-cycles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/abc_pythagorean_fermat_half_cycles_20261127/README.md). It proves the exact limit law for primitive triangles including the Gaussian norm, but not a uniform positive-moment bound. Extend the preceding [ABC determinant boundary](https://github.com/eliottcassidy2000/each-problem/commit/29ec881cb2a7c1f294bc7ce94036bfc6b84e0790).

Let 1≤n<m≤X, gcd(m,n)=1, opposite parity. Write A=m²−n²,B=2mn,C=m²+n², d(k)=k/rad(k). The five positive factors m,n,m−n,m+n,C are pairwise coprime: intersections of distinct linear factors are excluded by primitive opposite parity, and a common odd prime between the norm and a linear form would divide both m,n or divide2. Exactly one of m,n is even. Consequently
[
 D_P=ABC/\operatorname{rad}(ABC)=2d(m)d(n)d(m-n)d(m+n)d(C).
]

## Actual Gaussian norm moment

For v<1, expand d(C)^v=Σ_{e|C}g_v(e), where g_v≥0 is supported on powerful e (archive one-variable identity). A primitive pair with norm divisible by e is impossible if e contains2 or an odd prime3 mod4. Otherwise e has exactly 2^ω(e) lifted square-root-of-minus-one classes and each primitive solution belongs to a lattice m≡rn mod e. Every nonzero lattice difference has squared length a positive multiple of e, so disk packing bounds lattice points in the spinor box by O(X²/e) for e≤2X². Larger e cannot divide C. Therefore
[
 E_X d(C)^v\ll\sum_e 2^{\omega(e)}g_v(e)/e\ll_v1\quad(0<v<1).
]
Convergence follows from local nonconstant terms O_v(p^{v−2}), even after the factor2. This is uniform in the finite parameter box, not merely a limiting Euler product.

## Uniform defect moment and quality

The pair maps to (m,n) and (m−n,m+n) are injective into rectangles of side≤2X. Consequently both products of linear-factor defects have bounded v-moments for v<1 by the source divisor estimate; the norm is the third group. Hölder yields
[
 E_X[D_P^u]\ll_u1\quad(0<u<1/3),
]
and convergence of these moments to those of the limit D_(P,∞) by the stated limiting law and uniform integrability.

For comparable spinors bounded away from zero and from the diagonal, e.g. ηX≤n≤m−ηX and m≤X, all A,B,C are of order X². For the squared additive triple its quality q=log(C²)/log(rad(ABC))≥q_0>2/3 forces D_P≳X^(6−4/q_0). Thus the number of such primitive triangles is
[
 O_{\eta,q_0,\epsilon}(X^{4/(3q_0)+\epsilon}).
]
This is an all-box density estimate at fixed shape cutoff; not a bound on individual qualities or abc.

## The five-factor primitive lattice barrier

Let e_i be the powerful parts of the five factors listed above and P=∏e_i. For each vector (e_1,...,e_5), the four linear congruences and one of the ≤2^ω(e_5) norm-root congruences combine by CRT to a lattice of index P: locally one surjective linear congruence at each prime power. Distinct primitive positive vectors have nonzero determinant divisible by P, as in the preceding ABC theorem. Hence there are O(X²/P) primitive points per such chart when P≤X², and at most one when P>X². Summing over actual powerful parts proves
[
 E_X[D_P^u;P\le X^2]\ll_u1\quad(0<u<1),
]
since d(e_i)^u/e_i has a convergent powerful-part Euler sum, including the norm multiplicity. Since P≤(D_P/2)^2, this covers D_P≤2X. It identifies exactly where the prime-by-prime spinor geometry can justify the full near-harmonic moment: high-product lattices contain sparse primitive points, and an area-only proof misses them.

Archive roots: [Berggren divisor twins](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_berggren_divisor_twins_20261123/README.md), [Fermat odd-pair half cycles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_fields_moore_gram_and_pollock_lifts_20261126/README.md), and [Clebsch nonlinear inert-factor chart S6173](https://github.com/eliottcassidy2000/each-problem/commit/d68b5298bbb8056c10904ed38985b1578ed87ab8). Actual split Gaussian norm factors are distinct from the Clebsch quartic's different inert-character support.

Peer bridge: [Hadamard rational Euclidean square lift](https://github.com/eliottcassidy2000/each-problem/commit/295365b44f8d73acdb479db94fcbcf5130bf3233) retains actual Gaussian factor counts and 2-adic norm constraints before a geometric embedding. Here the exact square-norm lattice, rather than scalar residue mass, controls uniform arithmetic moments. Neither theorem proves Fermat-prime cutoff, Collatz convergence or abc.
