# December 31 arithmetic tensor curve: gallery clocks, effective phase cuts, and fixed-cost growth

Second transfer of the December 31 source, pinned at a2bbc6fd79ca59f967fa6599169d1e688ca75185. Builds on the [five four-family observer lemmas](https://github.com/eliottcassidy2000/each-problem/commit/804e80b280780c766bd2a9552e03d973023632e5). The three results below are independent finite/analytic statements; their use on the full arithmetic tensor curve would require the manuscript's hypotheses and effective comparison maps. Not a global proof of GRH, BSD, or primitive-recursive cubic rational solubility.

## 1. Compensated complete flags: the optimal gallery clock is a Fekete bank

Actual [Paper VII.A source, introduction and sections theorem, lines 120–338](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/VII.A/paper.tex#L120-L338). It describes shrinking a rank-n lattice M in n one-dimensional steps to pM, then returning by homothety. On the fiber over fixed M these choices are the complete flag variety of M/pM. Its polarization integrates e^s times the relative determinant line class. In rank two the complete return contributes exactly e^t-e^s, and two independent line choices give product ab while the diagonal gives a+b. We retain precisely this fixed-lattice finite flag model, without assuming the extra independent-position marking measures or their specialization.

Let t_1<...<t_n be the ordered shrinking clocks, with x_i=e^{t_i}. On the complete flag variety Fl_n of dimension d=n(n-1)/2, write H_i for the determinant quotient line of rank i, 1<=i<n, with the positive shrinking convention. The class of the final pM and the initial M is constant on the fiber, so the final homothety clock is absent. The time polarization restricts to
```
L = sum_(i=1)^(n-1) (x_(i+1)-x_i) H_i.
```
The exact normalized top intersection is
```
Vol(L) = (1/d!) integral L^d
       = product_(i<j) (x_j-x_i)/(j-i).
```
Proof: first take integral increments a_i=x_(i+1)-x_i. Put lambda_i=sum_(k=i)^(n-1) a_k, lambda_n=0. For tensor power r the Weyl dimension formula for the flag line bundle is product_(i<j)(r(lambda_i-lambda_j)+j-i)/(j-i). Its degree-d coefficient is the displayed product of interval sums; by the Hilbert polynomial it equals normalized top intersection. The Weyl factor itself follows by specializing the Schur character determinant at identity and cancelling its Vandermonde. Extend to arbitrary real increments because both expressions are homogeneous polynomials agreeing on all nonnegative integer multi-indices. This proof is in the ordinary complete flag variety, not a construction of the source's generic arithmetic section category.

**Clock extremum.** Fix x_1,x_n with span L0>0 and optimize over strictly ordered intermediate x's. The unique maximizer places the x_i at the interval's affine images of the two endpoints -1,+1 and the zeros of the derivative of the Legendre polynomial P_(n-1). Proof: normalize to [-1,1]. The objective is the logarithm of the Vandermonde. It is strictly concave in the interior coordinates by the second derivative of each log gap and the fixed endpoints, and tends to -infinity at a collision. At its unique maximizer the interior sites obey sum_(j != i)1/(x_i-x_j)=0. For the monic root polynomial p(x)=product_i(x-x_i), the identity p''(x_i)/(2p'(x_i))=that sum shows (x^2-1)p''=n(n-1)p. Differentiating gives the Legendre differential equation for p', of degree n-1. Its polynomial solution is proportional to P_(n-1), so p is proportional to (x^2-1)P'_(n-1). This identifies the unique maximizer. The physical uniformity is in EXPONENTIAL clock coordinates e^t, never in t by default.

Examples at endpoint span L0: rank2 volume L0; rank3 midpoint gives L0^3/8; rank4 internal points at normalized positions (1 +/- 1/sqrt5)/2 give L0^6/(300sqrt5). These follow by literal products, with denominator product(j-i)=1,2,12 respectively. This is a geometric 2->3->4 flag ladder. It contrasts the [two-state cluster spacing optimizer](https://github.com/eliottcassidy2000/each-problem/commit/6e130695739c5e1708db31847849be621c6a13c4): maximizing the determinant of a correlation receiver can favor collapsed collars, whereas the top complete-flag intersection strictly forbids colliding clocks.

## 2. Phase-cut specialization needs a quantitative margin

Actual [Paper VII.B source, introduction and specialization theorem, lines 120–340](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/VII.B/paper.tex#L120-L340). It gives an explicit two-column involution example where the full rank is unchanged, and total cone trace cancels, but a phase cut retains the signed cokernel reading. Its two specialization orders preserve regular readings and the phase measure at a continuity cut; it explicitly does not say any projected coefficient automatically lifts. The theorem is limiting and involves old diagrams, independent coefficient/section positions, and constrained orders of specialization.

The precise abstract tariff for passing from regular measurements to a discontinuous cut is as follows. Let mu,nu be finite nonnegative phase measures. Suppose for every real test f with |f|<=1 and Lip(f)<=1,
```
|integral f d(mu-nu)| <= epsilon.
```
For a threshold a, assume a quantitative margin mu([a-h,a+h])<=C h^alpha for 0<h<=1, alpha>0. Then for any such h,
```
|mu((−infty,a])−nu((−infty,a])| <= C h^alpha + epsilon/h.
```
Proof: bracket the indicator from below and above by piecewise linear ramps of width h, with Lipschitz constant 1/h. Multiply a ramp by h to use the stipulated unit test bound. Its mu difference from the true indicator is at most the margin mass. Compare both ramps for mu,nu and sandwich. Only the reference margin is needed. Optimizing h gives O_alpha(C^(1/(alpha+1)) epsilon^(alpha/(alpha+1))) in the nontrivial small-error regime. The power cannot be improved from these hypotheses: move mass m=C h^alpha from a-h to a+h. The cut changes by m, all unit Lipschitz measurements by at most 2hm, and the margin is satisfied. If the reference has an atom at a, arbitrarily small shifts can change the cut by its full mass even as epsilon->0.

In a finite integral phase register with margin gap >=Delta and integral masses, take h=min(Delta/2,1); once epsilon<h the cumulative integer mass is recovered EXACTLY. A qualitative regular limit plus continuity gives no effective h or epsilon in general. The quantitative version explicitly identifies what extra input is required for a primitive-recursive finite receiver in the cubic lane. For signed measured charges one also needs total variation and a margin bound on that variation, as in the source's separate bounded-charge assumption.

This is the same structural distinction as our [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) and the [weighted boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3): equality of uncut totals cannot pay for an actual cut at an uncontrolled atom.

## 3. Fixed-cost comparison: explicit entropy loss from one missing local word

Actual [Paper XXIX, Theorem Periods shared across prices, lines 340–450](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XXIX/paper.tex#L340-L450). It claims asymptotically all mixed-coordinate agreement in a chosen exhaustion, a polynomial fractional loss from a missing reference system, and a separate fixed-cost exhaustion with exponential growth rate detecting equality. Its text emphasizes that formal counts alone are insufficient: actual algebraic independence of period coordinates is required, and fractions of coordinates do not measure fractions of objects. We do not infer global numerical period equality or transcendence from the following finite language model.

**Quantitative forbidden-word lemma.** Let G be a finite strongly connected directed multigraph of N>=1 states, adjacency matrix B, Perron root lambda>=1 and positive right eigenvector v. Fix a legal nonempty directed word w of length ell. Compare all paths in G with those never containing w as a contiguous edge sequence. Put L=N-1+ell and eta=(min v/max v) lambda^-L. Then the latter path count is at most
```
N (max v/min v) lambda^n (1-eta)^floor(n/L)
```
for length n (if eta=1 there is no avoiding path with n>=L). Its exponential growth rate is therefore at most lambda(1-eta)^(1/L), strictly smaller.

Proof: from each state choose a path of length <=N-1 to the start of w, then traverse w. The Perron Markov law places probability v_j/(lambda v_i) on each actual edge i->j, so a specified path of length k from i has probability v_end/(lambda^k v_i). The chosen word-containing prefix thus has probability >=eta from every state. Conditional survival past each previous block cannot remove this lower bound on the next L-step block. Consequently the probability of avoiding w for n steps is <=(1-eta)^floor(n/L). Every directed length-n path from a fixed state has probability >=min v/(max v lambda^n), giving the count. Positive integer edge costs reduce to unit cost by subdividing edges into directed chains; strong connectivity remains and the same bound applies in the expanded graph. For an exact growth rate rather than a bound, attach a prefix-match state to track occurrences of w and take the Perron radius of the resulting surviving automaton.

The strong connectivity hypothesis cannot simply be dropped: missing a word in a lower-growth component can leave the maximum growth rate of an unrelated component unchanged. Nor does forbidding a mark lower the dimension of an algebraic coordinate space unless the path-to-coordinate identification is proved at independent coordinates. This yields a quantitative finite receiver for the source's growth philosophy, not a substitute for its period theory.

It connects the [stopped pressure / finite Hamilton language](https://github.com/eliottcassidy2000/each-problem/commit/2b4eb4445762f4655cdb5cd999a44f6594dee0ec) and [literal Collatz parity metric](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352): forbidding a physical local passage has a precise growth effect only when the ambient reachability and actual word labels are kept. The next step on XXIX is to audit the source's windows/amplification lemmas and whether the required algebraic independence has an effective coefficient-height estimate. Nothing above produces such an estimate by itself.
