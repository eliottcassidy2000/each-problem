# Codex July15 S16 backfill: the Farey descendant-count stream has a sharp finite decoder

Archive pass 137, final-index 3788. Source [S16 operation-congruence reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-self-similar-object-is-the-operation-congruence-not-the-count-codex-S16.md), section 3.1. The source shows instantaneous toothpick count and chain-length code are not recursive states. We prove that a finite *time series* of scalar descendant counts reconstructs the entire unordered Farey address, with the exact worst horizon. Take a gap of F_k, endpoints' denominators i,j with 1<=i,j<=k, gcd(i,j)=1, i+j>k. Every ordered coprime such pair occurs as a Farey gap; this is Bezout with the determinant-one condition.

## 1. Exact count decoder

Follow the descendants of that gap in F_K (K>=k); write G_{i,j}(K) for their number. Every fraction strictly between the original endpoints has a unique positive primitive address (a,b), whose denominator is ai+bj. This follows from the unimodular two-column matrix of the original reduced fractions: positive coefficients characterize the open cone and the determinant-one change of basis preserves primitive pairs. Thus
G_{i,j}(K)=1+#{a,b>=1 : gcd(a,b)=1, ai+bj<=K}.
Equivalently its jump series is sum_{(a,b)=1,a,b>=1} z^(ai+bj). In particular the first split occurs at s=i+j; the first subsequent new jump is at s+min(i,j), since any other primitive positive address has at least one coordinate >=2 and (2,1),(1,2) attain the bound. Both generations are literal Stern–Brocot operations.

Therefore the full count stream determines unordered {i,j} from just its first two nonzero jump times. It never distinguishes the reflected order (i,j) vs (j,i), because swapping a,b leaves the series unchanged. One additional side bit, naming which first child splits earlier, determines the order whenever i!=j; i=j occurs only for (1,1). For fixed i,j the count series also has asymptotic G(K)=3K²/(pi² ij)+O_{i,j}(K log K), by Mobius inversion of primitive lattice points in a triangle of area K²/(2ij); the leading coefficient alone discards the split times.

## 2. Exact worst finite observation horizon

Let H(k) be the smallest absolute order K>=k such that the entire observed scalar sequence (G(k),...,G(K)) distinguishes every unordered gap denominator pair at F_k. Then
```
H(1)=1, H(2)=2, H(3)=4,
H(k)=3k-6  if k>=4 and 3 does not divide k,
H(k)=3k-9  if k>=6 and 3 divides k.
```
Thus no single immediate count is a state, but a horizon of about 3k does suffice for the reflection quotient; the delay is about 2k after the current order.

Proof: two distinct pairs with different first times s,s' separate at the smaller first time. Two with the same s but unequal smaller denominator m<m' separate exactly at s+m: both sequences have just the same first jump before then. For any fixed sum with at least two candidates, its latest possible separating time is s plus the second-largest admissible smaller denominator. Necessity and sufficiency of the maximum of these pairwise separation times follow directly from the finite histories.

For k>=4 the sums 2k-1 and 2k-2 each have at most one admissible unordered pair (the diagonal pair is not coprime). At s=2k-3 the pairs (k-3,k) and (k-2,k-1) both exist exactly when 3 does not divide k. Their distinguishing time is 3k-6. For every smaller s the second-largest possible smaller denominator is at most floor((s-3)/2), so s+floor((s-3)/2) <=3k-8. Differing first times separate by 2k-2<=3k-6. This proves the first case.

If 3 divides k and k>=6, only (k-2,k-1) is allowed at s=2k-3; at s=2k-4 the possibilities (k-4,k), (k-3,k-1) cannot both be coprime (opposite parity conditions), so again at most one. At s=2k-5 the two middle pairs (k-4,k-1), (k-3,k-2) are coprime, since gcd(k-4,k-1)=gcd(k-1,3)=1 and the latter pair is consecutive; their separating time 3k-9 attains the upper bound s+floor((s-3)/2) over all s<=2k-5. The differing-first-time bound 2k-2<=3k-9 holds for k>=9; at k=6 the sum 10 has no admissible pair, so the second-largest first time is 9, agreeing. The base cases enumerate directly: k=1 and2 have a single unordered pair; k=3 admits (1,3),(2,3) separating at4.

Independent replay: grouping all coprime pairs by sum verifies the formula for k=3..100. A second literal Stern–Brocot descendant replay for every gap pair at k=3..22 (615 root states) verifies injectivity through exactly H(k) and failure at H(k)-1. The constructions above give named all-height extremal collision pairs, so these finite replays are only regression checks.

## 3. Operation information

This gives a constructive converse to the older "count is not an operation congruence" warning: although one instantaneous count is blind to denominator identity, a finite future-observation word is a minimal sufficient state on the unordered address quotient. Once decoded, all future unordered count evolution recurs by the true denominator law. The side bit restores actual left/right branching, not arbitrary metric owner or external runner state. In the dyadic toothpick interpretation, the second birth is a named delay; in the Collatz first-hit literature a return time often forgets which arm moved. Here the sharp witness is the 3-modulus obstruction at the top of the Farey denominator grid, not a conjecture on Collatz.

Three archive roots: S16 exact Stern–Brocot rewrite; S17 missing-one transparent Farey contact; S21 prefix-state gluing. Peer S190 common-clock hole nerve shows independent witnesses can fail to glue, while this binary tree has exactly reconstructible (unordered) clocks. Peer's S234 fixed-H SCC pole tracks singleton gaps from a scalar count by a *different* limiting dictionary. No inference about general LRC, tournament occupancy or absolute shtuka.
