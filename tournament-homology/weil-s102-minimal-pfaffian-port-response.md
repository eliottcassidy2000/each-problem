# S102: necessary and sufficient Pfaffian boundary observables

Source: [S102 parity interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/pfaffian/PARITY_INTERFACES.md) establishes sufficient mixed-port transfer and an explicit obstruction to separate scalar root energies. We establish exact equality of responses on all **tournament** port matrices (not arbitrary real probes). Work over Q or R.

Fix k named external vertices and independently orient every port-port edge. Let E be its skew adjacency matrix; its independent entries are signs.

## Even interior, even k

For each invertible even skew interior A and coupling matrix U, set a=Pf(A), K=U^T A^{-1}U. Then the complete response is f(E)=a Pf(E+K), as in the source.

**Theorem 1.** Two such interiors agree on every sign E if and only if their pairs (a,K) agree, for k even and at least 2. For k=0 only a is visible.

Proof: each independent E-entry occurs with degree at most one, so f is a multi-affine polynomial and its coefficients equal its Walsh coefficients on the sign cube. For any perfect matching M of the k ports, its full monomial has coefficient ±a. For every pair i,j, choose any perfect matching M of the complement of {i,j}. The coefficient of the E-monomial indexed by M is exactly ±a K_ij: the remaining pair in the Pfaffian must be {i,j} and must use its K entry. These coefficients determine a and every K_ij, since a≠0. Sufficiency follows by substitution. This proves exact minimality in the quotient sense, not a lower bound on the number of arbitrary nonlinear bits of description.

## Odd interior, odd k

Use the source's one-mode elimination, written
f(E)=a Pf([[0,gamma],[-gamma^T,E+K]])
with a nonzero rational prefactor (including the pivot sign), a row gamma and a skew K. Define the intrinsic covector w=a gamma. Then f(E)=Pf([[0,w],[-w^T,E+K]]), by linearity in its first row.

**Theorem 2.** The exact observable is (w,w wedge K). In particular if w=0 every response on this port menu is zero. For w≠0, the invisible mixed-attachment changes are exactly
K -> K+w wedge eta
for arbitrary covector eta. Equivalently the visible mixed form is K restricted to ker(w). This is independent of the chosen odd pivot.

Proof: again the sign cube recovers every multi-affine coefficient. Choosing a perfect matching on the complement of one port i isolates ±w_i as a coefficient of degree (k-1)/2. Choosing a perfect matching on the complement of three ports i,j,l isolates ±(w_i K_jl - w_j K_il + w_l K_ij), the coefficient of w wedge K. This works for k>=3; for k=1 no mixed form can occur.

For sufficiency write the Pfaffian as the top exterior coefficient of w wedge exp(E+K), identifying E and K with their alternating 2-forms. If w'=w≠0 and w wedge K'=w wedge K, take a basis with w first; wedging by w kills exactly the 2-forms with a w factor, hence K'-K=w wedge eta. This difference squares to zero, and its exponential is 1+w wedge eta, which vanishes against the initial w in every nonconstant term. Thus all coefficients, not only the top two degrees, agree. If w=0 every response is zero. Restriction to ker(w) is exactly the same quotient of 2-forms.

Geometrically the odd interior has one named residual mode and a mixed form on the (k-1)-dimensional kernel of that mode. It is unnecessary to retain all k(k-1)/2 skew entries of K separately: k-1 of those coordinates are pure gauge when w≠0. The unrestricted even-interior form has no such gauge.

## Physical reads

No ability to specify non-tournament external adjacency is required. A coefficient can be read exactly by averaging against its sign monomial, or by alternating changes on a matching, leaving all other E entries fixed when the complementary port set has size 0,1,2 (even interior) or 1,3 (odd interior) and averaging any residual variables. This is a characterization of the full response, not a claim that minimal adaptive query cost equals continuous coordinate count.

This closes the fixed-menu operation-equivalence gap left by a merely sufficient port state. It does not determine the hidden tournament isotype, Hamilton path count, or the intrinsic legal-move graph. In the Chan–Pak context it supplies an exact criterion for when a Pfaffian interface can replace a physical graph interface without losing *Pfaffian* responses; it cannot substitute for literal Hamilton counts.

Related archive mechanisms: [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). Named exterior coefficients reveal exactly which parts of the boundary become observable, rather than imposing an isomorphism of full underlying objects.
