# Conditional signed-clock microcluster law at the cubic drift scale

2027-01-01. Exact local translated-Haar model relevant to [the finite-height near-relation proof](https://github.com/eliottcassidy2000/each-problem/commit/391b51c9fbaf4f2c1ab69458ee3945e3fd10f192), [sharp signed rational-grid threshold](https://github.com/eliottcassidy2000/each-problem/commit/5457600d4445cfb4b90ebfbc0ca7fda1158a74cc), and the new finite-height clustering obstruction. It is **not** a theorem asserting that every Farey pair has this comparison law, nor that the global critical-height process is Poisson.

Let m=n−1, X_i independent Haar on the circle and U_i independent uniform[0,1], independent of X. For u∈R define X_i(u)=X_i+u U_i/n³ mod1. Let A_n(u) mean that some independent signing attains mutual clearance 1/n among these m positions. Condition on A_n(0).

**Theorem.** For every fixed a,b≥0,
```
Pr(A_n(u) for every −a≤u≤b | A_n(0)) → exp(−(a+b)/3).
```
More strongly, for each fixed bounded local window the conditional success set is, with probability 1−o(1), the intersection of that window with an interval [−L_n,R_n]; the two endpoint lengths converge jointly in law to independent exponentials of rate 1/3. Thus the limiting local cluster as viewed from a successful clock is an interval of length Gamma(shape=2, rate=1/3), mean six in cubic-drift units. This is a Palm-type conditional model; a global count of intervals or their Farey samples needs additional arguments.

## Proof

1. Signed orientation. Conditional on one prescribed signing succeeding at u=0, the signed circular gaps are 1/n + (1/n)Z_i with Z uniform on the sum-one simplex of m coordinates; anchored rotation and cyclic order of label names are independent of Z. By the shrinking reflection-phase interlacing argument, with conditional probability 1−o(1) the original and reflected points have combined cross-gaps strictly below 1/n, with slack much larger than n^{-3}. For instance take normalized slack discrepancy ≤m^{-1/8}/10, and reflection shift in [m^{-1/8}/m,(1−m^{-1/8})/m]. These constraints hold with probability 1−o(1) by concentration of the uniform order statistics and the independent uniform phase. They force a unique sign class up to global reversal, uniformly under *all* perturbations of size O(n^{-3}) on any fixed compact u-window. Indeed m occupied cells each have two possible sites, and a mixed sheet creates a cross-gap below the required clearance.

2. Average over all literal sign labels ε∈{±1}^m. Conditional on the signed configuration being successful, the sign vector is iid fair and independent of both the signed positions and U_i, since Haar positions are invariant under sign changes. The usual 2-to-1 global reversal multiplicity cancels upon conditioning on A_n(0). The atypical configurations from step 1 contribute o(1) to this conditional law, by summing their probabilities over prescribed signings and dividing by the one-clock success probability asymptotic. Thus for the purpose of local limits one may work with the single preserved signing and iid signed slopes V_i=ε_i U_i, which are independent uniform[-1,1]. Reading these in the circular order of the signed points preserves their iid distribution and independence from Z.

3. On a bounded u-window the cyclic order cannot change since each position moves O(n^-3) while initial gaps ≥1/n. Put D_i=V_(i+1)−V_i, with cyclic subscripts. The i-th gap at u is 1/n+Z_i/n+u D_i/n³. For all −a≤u≤b it stays legal iff
```
Z_i ≥ [a(D_i)_+ + b(−D_i)_+]/n².
```
Conditional on the signed slopes, the uniform simplex probability is exactly
```
[1−n^(−2) Σ_i(a(D_i)_+ + b(−D_i)_+)]_+^(m−1).
```
This follows by translating each lower bound and rescaling the remaining simplex, whose dimension is m−1. On the preserved signing the inequalities are all linear in u and their intersection is an interval containing zero. If a slope difference is zero it contributes no endpoint restriction.

4. The cyclic differences are 1-dependent, bounded and have E(D_i)_+=E(−D_i)_+=1/3 (the expected absolute difference of two independent uniform[-1,1] values is 2/3). The empirical means therefore converge in probability by a variance O(1/m) argument. Since m∼n, the simplex probability converges in probability and expectation to exp(−(a+b)/3). Joint survival of the endpoint lengths is exactly this event, yielding independent exponential limits. The rare sign-ambiguity errors tend to zero, so this is also the local success-set limit of the full sign-optimized event.

## Consequences and scope

At a single nearby translated-Haar clock of positive drift W=τ/n³, the conditional success probability tends to exp(−τ/3); without sign choice the same computation gives exp(−τ/6) since raw U_i are uniform[0,1]. The distinction is a factor two in the signed cluster entry rate, not a count of independent clocks. At finite-height B, a Farey distance Δ with BΔ~τ/n³ has this natural local scale if its one-row distribution can be coupled to the stated translated-Haar model. The general finite-height proof uses translated kernels; demonstrating the needed comparison uniformly for the relevant near tuples, and controlling interactions of distant clusters, is a separate step. The theorem suggests a nontrivial continuum at B~βQ²/n³, not simple independence there.

Archive connections: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retain the two sides of the same gap; [boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3) prices literal local boundary movement; [stopped currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) separates an interval entry from its occupation. The exact simplex factor is a named-gap analogue, not a claim about Collatz or native speed trajectories.
