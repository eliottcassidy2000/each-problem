# Transfer 997 — S401: optimal positive angular quadrature from the exact semigroup fringe

Chronological archive record `klein:2026-07-22:S401`, [historical log 62ff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-2026-07-22-23-UNBOUNDED.md#L62-L95). Read the full actual [THM-2142](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2142-the-half-angle-bridge-ab-monoid-is-the-ctu-cyclotomic-skeleton.md). Its half-angle/binomial bridge is classical; the useful warning is that an unmarked (p+q)-root-of-unity grid aliases charges instead of extracting the constant term. Here we solve the asymptotically exact positive quadrature problem for *every finite two-sided support*, including the minimum and uniqueness of an optimal rule, not just a grid sufficient by degree. The archived GMC(2) build is reported there; no independent Lean build or higher-dimensional GMC proof is claimed.

## 1. What must be read?
Let S⊂Z be finite, with both positive and negative exponents. Normalize by g=gcd(S), passing to z=u^g (choose any lift for a quadrature point in z). Reverse signs if needed so max(S/g)=p>=q=-min(S/g)>0. Write A=(S/g)∪{0}. For integer moment budget M consider integration against a positive weighted bank of points of the unit circle, total mass 1, required to reproduce CT[f^n] for EVERY f supported in S, n=0,...,M. Weights are arbitrary positive real numbers; locations need not be roots of unity.

The exact requirement is vanishing of all Fourier coefficients at nonzero charges in M A (sum of M elements, padding by 0) and their negatives. Indeed the coefficient of a marked multiset of support coefficients in f^n is a nonzero multinomial times its character, so equality for all choices of coefficients forces every such Fourier read. Conversely those reads suffice by expansion. Positive real weights give conjugate Fourier symmetry. This is considerably stronger than integrating powers of one fixed Laurent polynomial with cancellations; do not claim a lower bound for that weaker task.

## 2. The general exact eventual minimum
Define the numerical semigroups
```
H_+ = <p-a : a∈A>;
H_- = <p+a : a∈A>   (use only if p=q).
```
They contain p, and generators have gcd 1 by the normalization, so each is cofinite. Put F equal to the largest nonnegative integer outside H_+ for p>q, or the largest outside H_+∪H_- for p=q; take F=-1 when there is no such gap.

**Theorem.** For every sufficiently large M the minimum number of positive quadrature nodes is exactly
```
N_M = p M - F.
```
In the normalized z-chart the only optimal rules are rotated regular N_M-gons with equal weight 1/N_M (permutation of nodes irrelevant). In the original u chart each point may be any g-th root of its specified z point. Thus the upper size of the frequency band pM need not be paid in full: the constant saving is a literal Frobenius fringe, not a scalar approximation.

### A finite sufficient threshold
For H_+ containing p, choose its Apéry representatives h_r (smallest nonnegative element in residue r mod p) and choose a representation using ell_r generators. Set B_+=max(0,p ell_r-h_r). For equal extremes also choose B_- this way and set B=max(B_+,B_-); otherwise B=B_+. These are finite calculations by shortest paths on residues, using edges of length p-a (or p+a) and keeping the minimum number of terms at ties. Choose M large enough that:
- all positive integer d<=B occur in the signed set M A∪(-M A);
- N_M>B, N_M>0, 2N_M>pM;
- if p>q, N_M>qM.
The first condition is eventually true: gcd(A)=1 gives an integral combination for each d. Since both signs occur, any negative coefficient of a nonzero generator can be made nonnegative by adding a positive zero-sum relation using an opposite-sign generator, without lowering any other coefficient. Thus there is a finite word for every d, and padding by zeros preserves it. No search to an unknown limiting density is required.

### Proof
For a putative positive charge d≤pM its deficit from the largest charge is h=pM-d. The charge d occurs in M A iff h is representable by at most M deficit generators (pad by p-p=0). If h≥h_r and h≡r mod p then represent it by the chosen ell_r generators plus (h-h_r)/p copies of p. The total length is at most M whenever d≥p ell_r-h_r. The identical statement for a negative charge uses H_- when p=q.

Now for each 1≤d<N_M the deficit h>F belongs to the indicated semigroup (at least one of H_+,H_- at a tied extremum). At d>B the length bound suffices; at d<=B the finite bank does. At d=N_M the deficit is F, not representable in the relevant semigroup(s), or -1 if F=-1. When p>q, the negative side cannot supply that missing absolute charge because d>qM. Thus the signed frequency bank contains the entire interval 1,...,N_M-1 but misses N_M. And it has no positive multiple 2N_M or higher because its maximum absolute charge is pM.

A positive quadrature with L nodes realizing these reads must have L>=N_M: the N_M monomials 1,z,...,z^(N_M-1) are orthonormal in the weighted L2 metric since their differences lie in the full interval. At equality their square weighted evaluation matrix is unitary. Each row has squared norm N_M w_i=1, so every weight is 1/N_M. Orthogonality of distinct rows says Σ_(j=0)^(N_M-1)(z_i conjugate(z_k))^j=0, forcing their ratios to be nontrivial N_M-th roots of unity. Thus the grid is unique up to rotation. Conversely any such grid annihilates every observed nonzero frequency, since no multiple of its order is observed. This proves both optimality and classification.

## 3. Two-charge exact formula and a marked return
For S={p,-q} coprime, p>q>=1, H_+=<p,p+q>. The Frobenius integer is F=p(p+q)-2p-q. Every h in that semigroup has a representation by at most floor(h/p) generators, so for d>0 no separate low-charge bound B is needed. Hence for EVERY M with pM-F>qM and 2(pM-F)>pM,
```
N_M = pM - [p(p+q)-2p-q].
```
Example p=3,q=2: F=7, all M>=8 give exact minimum 3M-7. At M=8 only 17 rotated-grid nodes are needed, and fewer positive nodes cannot reproduce the full coefficient-marked bank. Symmetric p=q=1 gives exact M+1 for all M.

There is also an all-budget, exact *single marked return* version. Require only CT[(A u^p+B u^-q)^n] for all A,B, with gcd(p,q)=1 and n=l(p+q), l>=1. Its frequencies are (p+q)j for every integer j in [-q l,p l]. Set v=u^(p+q). The positive quadrature for this one return therefore needs exactly p l+1 points (p>=q), and the optimal v-grid is again uniquely regular up to rotation. Unlike the source's (p+q)-root averaging, the nodes must range over distinct v values. For a first primitive return it is precisely p+1 nodes, even though the full all-degrees bank may be larger. In the original gcd-g chart the same argument uses the primitive exponents and v=u^(g(p+q)). This cleanly separates the two observer tasks.

## 4. Exact independent replay
Enumerated every subset of [-4,4] containing 0 and both signs, gcd 1, positive extreme >= negative extreme (147 supports). For each, computed Apéry representatives by residue shortest paths, then iterated the actual integer sumset for M=1,...,80. Tested the finite sufficient threshold in §2, checking the first missing absolute frequency and absence of its nonzero multiples. All 11,560 qualifying cases agreed. Separately enumerated every coprime 1<=q<p<=12 and M<=300 satisfying the two-charge thresholds; all 11,654 literal r,s>=0, r+s<=M frequency-bank checks agreed. Total 23,214 exact integer checks. The minimum positive quadrature itself follows from the rank proof, not from numerical optimization over angles.

## 5. Connection, not numerical analogy
- [Capped unit sum Apéry rectangles](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos-crypto-cycle-000144-capped-unit-sums-Apery-rectangle-exact-uniformity.md) identify exact uniformity by neighboring semigroup membership. Here the same arithmetic object identifies the unique first missing absolute Fourier charge.
- [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) preserves the exact holes of reflected progression pieces rather than their interval hull. Our sharp threshold depends on the topmost hole, not its density.
- [Projective quadratic coefficient budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) retains a complete marked character register and prices it by rank/norm. Here positivity makes the lower bound an orthogonality dimension, and saturation forces the shape of the sampling grid.
- The earlier [first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) was consulted during this session; the 17 in the example is a computed sampling budget, not a Fermat-prime mechanism.
- Compare [Erdős's all-width phase residual law](https://github.com/eliottcassidy2000/each-problem/commit/a2d6404cddf83d0fd2c6d057a4369805e1c62280): both demand the actual phase classes, but independence of two arcs does not imply a whole harmonic Gram test.

A next problem is the genuinely smaller positive quadrature for powers of ONE prescribed Laurent polynomial, where same-charge coefficients may cancel, and the initial M range where the first missing frequency has an observed higher multiple. The theorem deliberately covers the exact coefficient-marked universal bank and its eventual range, not a generic harmonic sampling conjecture, a Jacobi-angle identity for all tournament spectra, or a global GMC claim.
