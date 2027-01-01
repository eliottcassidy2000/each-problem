# Transfer 2396 — exact non-full-residue block independence, and the failure of a local stratum argument

Actual [mac-mini June21 S14](https://github.com/eliottcassidy2000/math/commit/e440821d72be706ea75ffcb676562f350431bb08), follow-up to the finite CJJ-hierarchy localization. The archive observes small non-full-residue maxima in its bounded bank and proposes a global reduction via absence of resonant-arc coverage. The bounded observations cannot be upgraded by that mechanism. We give a counterexample to the no-cover assertion at a one-sided resonant arc, an exact all-height construction of primitive two-residue charts with much higher mass than the reported bounded maxima, and a complete sharp census of a large independent-block family. The actual proposed cap bound is **not** contradicted; what fails is the justification and the extrapolation of the small reported values.

## 1. The resonant center has two different marked sides

Let q=7 (or any odd prime q), E⊂Z_{≥0}, 0∈E, m=max E>1. Let R be its residue set mod q, and P the residue set of positive labels (so R=P∪{0}). In each half-interval of length 1/(qm) immediately to either side of x=a/q, with a≠0, every positive clock has sector a e mod q on the right, a e−1 mod q on the left. The zero clock is always in sector0.

Thus the right half of this narrow resonant window succeeds iff R is full. The left half succeeds iff the positive-label residues aP contain {0,2,3,...,q−1}, i.e. miss at most sector1. In a non-full R there can therefore be one successful left half: exactly when |R|=q−1, P=R (so a positive zero residue is present), and a maps the unique missing residue to 1. Otherwise no left half succeeds. At a=0 neither half succeeds when q≥3: positive phases near zero hit only sector0 or sector q−1, respectively.

For instance E={0,1,2,3,4,5,7,14} is primitive, missing residue6, and has positive zero residues. The entire open left window of x=6/7 of width 1/98 has complete seven-sector coverage. This specifically refutes the archive's statement “non-full shapes get no resonant-arc cover” under its actual floor-sector convention. Since all these narrow windows are disjoint, a non-full shape is forced to miss at least (2q−1)/(qm) mass (and 2/m when it has no exceptional left half). The bound tends to zero with span and hence cannot by itself imply a fixed global cover cap.

## 2. Exact independent occupancy blocks on integer rails

Let C be a nonempty finite set of distinct positive integers containing 1, and B a finite anchored base of nonnegative integers. Put D_C=q·lcm(C). For every positive integer d divisible by D_C with d>max C, form

    E_d=dB ∪ C.

This is primitive because C contains1. Its residue set is exactly {0}∪(C mod q), regardless of B. All dB labels exceed max C except the anchor. Most importantly the joint distribution of the **actual labeled masks** from dB and C is exactly the product of their two individual Haar distributions. This does not use an approximation or a decorrelation conjecture.

Proof: write x=(j+y)/d, j=0,...,d−1, y∈[0,1). Conditional on y, the base phases at dB are precisely B y. Each sector-mask event of C is a union of intervals whose endpoints lie on the 1/D_C grid. Each interval [l,r) contains exactly d(r−l) of the equally spaced x=(j+y)/d for generic y (d l,d r integers). Thus the conditional distribution of the complete C mask does not depend on y and equals its continuous Haar distribution. The same holds at every level of nested block expansion; repeatedly replacing a previous bank B by dB∪C with a new sufficiently divisible d yields the exact product of the original block-mask distributions, provided their positive labels remain distinct. In each step condition on the phase of the scaled bank, whose distribution may already be a product. The final residue register only remembers the outer low block C.

In particular if P_B(S) is the mass of exactly the missing inner-sector mask S for B, and H_C(S) is the mass that the unanchored positive block C hits every label in S, then on the entire rail

    p0(E_d)=Σ_S P_B(S) H_C(S).

For C={1} this is exactly p0(B)+p1(B)/q (one-miss) for every multiple of q greater than1, not merely in the limit. This is the low-outsider branch, distinct from [the previously proved dilated base with a physically far outsider](https://github.com/eliottcassidy2000/each-problem/commit/7a277480e37f39df0de98296dea134c77c851e16). It shows how a fixed residue support as small as {0,1} can carry a rich independent occupancy law as height grows.

There is also an exact off-rail rate. For each frozen missing mask S at y in a base cell, write the C-completion set as disjoint intervals [l,r) on the unit circle. The grid count /d minus length is Σ({dl−y}−{dr−y})/d, away from null boundaries. Integrate on the base cell in y. With G(t)=(frac(t)^2−frac(t))/2 the integral of each centered fractional part is the signed difference of G at the two y endpoints, since its slope in y is −1. Hence p0(E_d)=Φ+F(d mod D_C)/d exactly, where Φ is the product value and F is an explicitly finite rational residue function from the signed endpoints. F(0)=0; within every fixed residue rail the error is exactly a constant divided by d. The magnitude is at most (1/d) times the base average number of proper circular components of the C-completion set, since one interval incurs at most one grid-point error. This covers any fixed B,C, without an unbounded-frequency equidistribution assumption.

## 3. Complete sharp maxima in the following physical non-full family

For each size k=8,...,13, take B⊆[0,14] anchored, C⊆[1,14] containing1, r=|C|∈{1,...,5}, |B|=k−r, and every d divisible by D_C with d>14. All E_d are primitive and non-full residue shapes, because R⊆{0}∪C mod7 has at most six labels. We evaluate all 12,062,843 pairs of B and C, with the actual physical product theorem removing any need for a d bound. The sharp max for each r is below.

|k|r=1|r=2|r=3|r=4|r=5|overall attaining base|
|---:|---:|---:|---:|---:|---:|---|
|8|289/1470|523/5880|29/392|29/392|523/5880|{0,1,2,3,4,5,6}, C={1}|
|9|621/1715|145/588|883/5880|481/3528|883/5880|{0,1,2,3,4,5,6,7}, C={1}|
|10|1229/2744|16489/41160|12547/41160|8059/35280|8059/35280|{0,1,2,3,4,5,6,7,8}, C={1}|
|11|65599/123480|19841/41160|1375/3087|463/1260|9493/29400|{0,1,2,3,4,5,6,7,8,9}, C={1}|
|12|14873/24696|23021/41160|96289/185220|24485/49392|39359/88200|{0,1,2,3,4,5,6,7,8,9,10}, C={1}|
|13|27247/41160|51389/82320|219437/370440|46873/82320|688109/1234800|{0,1,2,3,4,5,6,7,8,9,10,12}, C={1}|

In every size the maximum here is a two-residue chart (r=1). Notably at k8,9,10 the maxima are 289/1470≈.1966, 621/1715≈.3621, 1229/2744≈.4479 rather than the archive's bounded .124/.214/.311. For example at k10 the family {0,1}∪{21,42,63,84,105,126,147,168} attains 1229/2744 exactly; all multiples d=21,28,... of7 also attain it. At k13 the optimal base in this family is not consecutive: it includes 0,...,10 and12. Its maximum is 27247/41160. These are exact all-height physical lower examples for the global non-full stratum and exact maxima for the stated separable independent-block bank. All remain strictly below the source's size-dependent caps: they do not furnish any counterexample to those caps or prove them globally.

## 4. Replay and scope

[Exact replay](https://github.com/eliottcassidy2000/each-problem/blob/fda8e579f03de2d52e78e01ba6373eaca421ff72/lonely-runner/transfer-2396/replay.js): use the literal grid D=2522520=7 lcm(1,...,14), 448 open cells. For all 14-bit positive label sets compute the 64-entry missing-inner-mask histogram by incremental OR at each midpoint. For C sets containing1 of size≤5, subset-zeta transform its missing mask histogram; the value of hitting every S is then the sum of C-miss bins disjoint from S. The product numerator is the integer dot product of the two histogram reads over D² (all integers below 2^53). 12,062,843 pairs were executed exactly; 18 additional direct physical wall integrations (six winners at d21 and d42, six size-two C witnesses on their actual divisibility rails) agreed. The proof provides the arithmetic identity closing all d on these rails, not a claim of convergence to iid outside the specified block structure.

The essential lesson for HYP-2749 is that a residue stratum encodes local phase behavior at a/q but does not encode the bulk occupancy law. In the present family the residue code can be almost empty while an entire independent base-mask distribution survives exactly. The proposed global localization requires a different, uniform argument.
