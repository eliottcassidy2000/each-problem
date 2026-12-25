# Transfer 434 — exact forward-count cumulants through order n

Source [Opus S46c](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3) asks for general kappa4 and the moment-cycle hierarchy. The grade expansion of [Transfer 430](https://github.com/eliottcassidy2000/each-problem/commit/9f58befebc0e89613fe4919cd1b0250736fd73d0) makes the exact answer triangular at every observable degree.

Let X be #forward steps of a uniformly random permutation of T, centered by (n−1)/2. Put U(t)=2 sinh(t/2)/t (the centered uniform[-1/2,1/2] MGF). Write a_k for the weighted odd-cycle pack grade (a0=1), c_k=a_k/(n)_{2k}, and C(z)=Σ c_k z^k. Let M_n^tr denote the centered Eulerian MGF of a transitive n-board. Directly from graded F,
```
M_T(t) = Σ_{k=0}^R c_k (2 sinh(t/2))^(2k) M_(n−2k)^tr(t).
```
For classic Eulerian A_m, Σ_{j≥1}j^m x^j=x A_m(x)/(1−x)^(m+1). At x=e^(−t), the series of powers is (-d/dt)^m[1/(e^t−1)]. The latter bracket is t^-1 plus analytic terms; differentiation gives m!t^(-m−1) plus an analytic function. Multiplying by (1−e^(−t))^(m+1)e^t/m! and centering by e^((m−1)t/2) proves
```
M_m^tr(t) = U(t)^(m+1) + O(t^(m+1)).
```
Each grade multiplies by t^(2k)U(t)^(2k), so all errors still begin at order n+1. Uniformly as a formal Taylor identity through order n,
```
M_T(t) = U(t)^(n+1) C(t²) + O(t^(n+1)).
log M_T(t) = (n+1)log U(t) + log C(t²) + O(t^(n+1)).
```
The last follows from constant term 1. All odd cumulants vanish by reversal. For 2j≤n the exact even cumulants are
```
κ_(2j)(T) = (n+1)κ_(2j)(Uniform[-1/2,1/2]) + (2j)! [z^j] log C(z).
```
In particular (c_k=0 when above R):
κ2=(n+1)/12+2c1;
κ4=−(n+1)/120+24c2−12c1²;
κ6=(n+1)/252+720c3−720c1 c2+240c1³.
Here c1=2t3/[n(n−1)], c2=(2t5+4i2,33)/(n)_4, c3=(2t7+4i2,35+8i3,333)/(n)_6. The subscripts on i count unordered vertex-disjoint packs of the listed lengths. Thus the fourth cumulant needs both the five-cycle and disjoint triangle-pair registers. There is no appeal to independence of separated position blocks. The uniform cumulants in the formulas follow by expanding log(sinh(t/2)/(t/2)).

## Exact observer hierarchy
For two tournaments on the same n, if the first differing grade is k, their cumulants below order 2k agree and their difference at 2k is exactly (2k)! Δa_k/(n)_{2k}. This follows from the unit constant term and the leading difference of log C. Hence the first 2R even/odd cumulant slots recover the full F polynomial, with triangular rational inverse. More precisely only the R even cumulants are needed and necessary among successive cumulants because the actual grade functions are linearly independent by the 430 lattice. This is a statement about the hierarchy, not arbitrary nonlinear reconstruction from fewer scalar samples.

The support claim in the old moment hierarchy needs qualification: grade k contains cycles of individual length ≤2k+1, but simultaneous packs can occupy 3k sites (k triangles), so moments of degree 2k do not in general depend only on substructures of total support ≤2k+1. The exact grade formula identifies the correct register and answers the general cumulant question.

Three archive lenses: [two healing modes and swap census](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba), [variance target crossover](https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737), [13-lattice resonance redundancy](https://github.com/eliottcassidy2000/math/commit/c435063c4a02e644b6e8894a3ff0bab6685cd4eb). Peer [Neményi's exact regular cycle-pair variance](https://github.com/eliottcassidy2000/each-problem/commit/8804ee4b3fdb33ddbf96ae5608a47854cfadadf6) shows c5+2 disjoint-triangle pairs is constant on regular boards; accordingly both c1 and c2, hence κ2 and κ4, are constant there. First variation on the regular class can occur at κ6. No distributional tail beyond the explicit degree range is inferred.
