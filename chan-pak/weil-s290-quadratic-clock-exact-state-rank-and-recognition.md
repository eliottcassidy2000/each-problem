# S290: exact state-size cost and rational recognition of the quadratic clock

Source [S290 marked transform](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/moonshine/PROOF.md). It proves B(y)=(1−qy)^(-1) A(y/(1−qy)^2), explicit observer/jet transport, and a positive two-state realization for scalar exponentials. Here we extend to all rational finite-state series, including polynomial transients. This is a state-transform theorem, not a physical tournament compiler.

## 1. All finite positive input automata lift.

Let A(x)=u^T (I−xM)^(-1)v with a finite d-state nonnegative integer matrix M and nonnegative boundary vectors u,v. For integer q≥0 put
 T=[[qI+M,qM],[I,qI]], U=(u,0), V=(v,0).
All entries are nonnegative integers. Schur complement of I−yT at its second diagonal block (1−qy)I gives top-left inverse
 (1−qy)[(1−qy)^2 I−yM]^-1.
Therefore U^T(I−yT)^(-1)V=B(y) identically. This is an explicit positive doubling for any weighted-walk state graph, not just a scalar recurrence. It transports the actual boundaries. At q=0 the two-state doubling is unnecessary.

## 2. Minimal algebraic state count: exactly 2r or 2r−1.

Take nonzero rational A=P/Q in reduced form, Q(0)=1, p=deg P, d=deg Q, q≠0. The minimal linear representation dimension over Q is r=max(d,p+1), the rank of its Hankel matrix (standard recurrence/linear-realization equivalence). Set k=max(2d,2p+1). Clearing denominators gives
 Q_B=(1−qy)^k Q(y/(1−qy)^2),
 P_B=(1−qy)^(k−1) P(y/(1−qy)^2).
Both polynomials are well defined. At y=1/q, exactly one of them vanishes or neither: if k=2d then Q_B(1/q) is the nonzero leading-Q term; if k=2p+1 then P_B(1/q) is the nonzero leading-P term. Away from that exceptional point any common zero would map to a common P,Q root. Thus they are coprime. Q_B has degree k because its leading term comes uniquely from Q(0)=1 (q nonzero); deg P_B≤k−1. Consequently the transformed series has exact minimal state dimension k. For strictly proper A (p<d), k=2r. For p≥d, k=2r−1; this includes purely polynomial input. Thus a hidden transient changes the optimal budget by precisely one, and the upper bound in Section 1 is sharp in the proper case even before demanding nonnegative integer states. This is a genuine resource lower bound.

For proper A, every nonzero pole corresponding to mode λ lifts through the quadratic z²−(2q+λ)z+q². Over characteristic zero the two new modes have the original multiplicity unless λ=−4q, where the pullback ramifies and doubles it. This follows directly from the factorization and no cancellation above. It explains the irrational mode escape in the source independently of numerical samples.

## 3. Exact inverse recognition by a two-sheet identity.

Let q nonzero, h=1/(q²y). The rational substitution φ(y)=y/(1−qy)^2 satisfies φ(h)=φ(y). Since φ is degree two, its fixed subfield under h is exactly Q(φ). Indeed y is quadratic over Q(φ), and h is the nonidentity involution. Hence a rational B regular at zero is in the image of the transform iff
 B(1/(q²y))=−qy B(y).
Necessity follows from (1−qh)=−(1−qy)/(qy). Conversely (1−qy)B(y) is invariant and so equals A(φ(y)) for a unique rational A; regularity at 0 follows because φ has a simple zero there. This recognizes the rational image by a single exact rational identity. It neither certifies the inverse coefficients nonnegative nor supplies a tournament realization (the archived counterexample B=1 to formal positivity is not in this rational image at q≠0; unrestricted formal substitution is a different domain).

A further hard gate: for any input all of whose coefficients are odd, even integer q preserves all parities. Odd q instead gives B mod 2=(1+y)/(1+y+y²), with period (1,0,1). Thus no odd-q transform of an all-odd Hamilton count sequence can itself be an all-order tournament Hamilton count sequence. Even q avoids that parity obstruction, not the actual graph realization constraint.

Three archive roots: [quadratic norm seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/moonshine/PROOF.md), [linear-code LP mismatch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51301-L51312), and [signed cycle-index antipodes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36754-L36765). The peer's [uniform path-cover run-word factorization](https://github.com/eliottcassidy2000/each-problem/commit/d7fb36a3df13ff154551491cfd6d4fccf7f6eb09) prices the actual interface rather than merely a scalar log H; likewise our doubled register is a state-realization result, not tournament closure. The archived 473 unclosed family repairs remain unclosed by this calculation.