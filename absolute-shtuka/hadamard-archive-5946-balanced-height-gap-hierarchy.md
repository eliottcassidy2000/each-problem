# S5946 — classify the sharp balanced-height boundary and every bounded-gap successor

Source [simple shadows and the height return](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_marked_integer_simple_groups_20261209/README.md) proves that compatible balanced p-adic residues with limsup |r_k|/p^k<1/(p+1) are ordinary integers; 1/(p+1) attains equality. We classify equality, then all successive extremal bounded-gap strata. This is a concrete height certificate on the marked unipotent integer comparison rail, not a global shtuka or a proof of the announced height inequalities.

Connections: [S5944 sharp 42-adic chamber](https://github.com/eliottcassidy2000/each-problem/commit/2217e10b99c38e45c9d7238fdb6c1496890260c3), [S5945 adaptive Tate depth](https://github.com/eliottcassidy2000/each-problem/commit/182bcd1b064811a84a363859f244e2d942069c2a), and [S5942 minimal polarized seam](https://github.com/eliottcassidy2000/each-problem/commit/4b3026bad9ab3283767bc86575f9abfbe707c883). Euclid's [two even harmonic convergence clocks](https://github.com/eliottcassidy2000/each-problem/commit/fc2c174b0e5f9b0fd4a4b0f3e086c86a65eeb1cd) and [least unit lift](https://github.com/eliottcassidy2000/each-problem/commit/37a60f7d9e4bb39f8648d701b0640a49f7908610) motivate reading actual alternating lift addresses rather than only their scalar absolute values.

## 1. Convert an integer height issue into a regenerative real clock

Let p≥2 prime, x∈Z_p, r_k its balanced residue mod p^k, and X_k=r_k/p^k. Pick any fixed tie convention at p=2. Then
```
X_(k+1)=(X_k+a_k)/p,  a_k∈Z.
```
Let L=limsup |X_k|. If x is not an ordinary integer there are infinitely many nonzero a_k. Suppose L<1/p. For all sufficiently late k, |a_k|≤(p+1)(L+ε)<2, so a_k∈{0,−1,1}. A nonzero step must have sign opposite X_k (otherwise |X_(k+1)|≥1/p), and sign flips at each such step; zero steps preserve the sign. No balanced tie arises at this height.

Record y_i>0 =|X| immediately after the i-th nonzero step, and g_i≥0 the number of zero steps until the next nonzero step. Then the entire absolute height clock is exactly
```
y_(i+1)=1/p−y_i/p^(g_i+1).
```
Zero stretches never enlarge |X|, so L=limsup y_i. Each y_i eventually at least (1−L−ε)/p. If gaps g_i are unbounded arbitrarily late, the next nonzero step approaches 1/p, contradicting L<1/p. Thus under this strict-height condition a finite largest recurrent gap m exists, and all sufficiently late g_i≤m.

## 2. Complete hierarchy of sharp lower bounds, with equality classification

For m≥0 define L_m=p^m/(p^(m+1)+1). It is the exact minimal limsup for infinitely many nonzero steps with largest recurrent zero-gap m.

Indeed along infinitely many g_i=m, y_(i+1)≥1/p−(L+ε)/p^(m+1); let ε→0 to get L≥L_m. Equality is achieved by eventual constant gap m and alternating nonzero signs: the contracting affine recurrence converges to the displayed fixed point.

**Equality forces eventual constant gap m, not merely low entropy.** When m≥1, if both gap m and a shorter gap recur infinitely, there are arbitrarily late transitions from a shorter gap to gap m. Immediately after the shorter gap, using y_prev≥(1−L−ε)/p, the height is at most
```
1/p−(1−L−ε)/p^(m+1).
```
The following gap m gives height at least
```
1/p−1/p^(m+2)+(1−L−ε)/p^(2m+2).
```
Consequently the whole mixed-gap sector obeys the stricter bound
```
L ≥ B_m=(p^(2m+1)−p^m+1)/(p^(2m+2)+1) > L_m.
```
The strict inequality follows by comparing rational numerators (equivalently the first upper bound at L=L_m is strictly below L_m because p^m(p−2)+1>0). This proves equality forces eventual gap m. At m=0 this is automatic. No assertion that B_m itself is sharp on all mixed-gap words; it is a proved separation above the equality set.

If no zero gaps ultimately recur, m=0 and equality height is 1/(p+1); otherwise the second threshold is p/(p²+1), separated by an exact gap from the first. Every noninteger BELOW the second threshold has eventual alternating nonzero ±1 digits, and those exactly at the second threshold have one zero between successive nonzeros. Mixed zero/no-zero gaps require height at least (p³−p+1)/(p⁴+1). The sequence L_m increases strictly to 1/p.

## 3. The extremal addresses are explicit rational integers modulo a fractional class

At equality L=L_m, the eventual balanced-digit series is a single alternating geometric series with spacing m+1:
```
x = z ± p^K/(1+p^(m+1)), z∈Z, K≥0.
```
This follows by summing the p-adically convergent tail Σ_{j≥0}(−1)^j p^(K+(m+1)j). Conversely each such p-adic rational has those balanced digits at all sufficiently large levels: the partial sums agree modulo p^k, and their normalized absolute values converge on active phases to L_m<1/2, while the fixed ordinary integer prefix becomes negligible. Hence the equality classification is exact. The residue of the nonintegral rational numerator modulo the denominator is one of ±p^j, j=0,...,m; this retains the phase of the periodic clock, rather than simply bounding height.

For genuine matrix integrality, use the SL₂(Z_p) lifts before independent projective sign choices, as in the historical source. Entrywise L<1/(p+1) still forces integrality; entrywise equality now has a specific rational escape family, not arbitrary p-adic integers. There is no claim these rational matrix entries combine into a common global integral frame at every place.

## 4. Exact rational period checks

For p=2,3,5,7,11, enumerate every gap word over {0,1,2,3} of length 1 through6. Solve its periodic magnitude recurrence over Q by composing the affine contracts f_g(y)=1/p−y/p^(g+1), taking the exact fixed point and reading every phase. All 27,300 words satisfy the L_m lower bound, and equality occurs exactly for the constant words. All 27,180 mixed words pass B_m. Algorithm uses rational numerator/denominator reductions (no floating-point comparison).

This reveals a structural hierarchy beyond the original strict return cutoff: low-height local solubility first has an isolated alternating equality class, then longer but fully periodic extremal address classes separated from mixed histories. It is a local marked height theorem, not an estimate of the actual global Stepanov sections that would imply abc or Roth.
