# Local Pfaffian spectrum at every skew-Hadamard center

Transfer 722, Klein S339: full [THM-1475](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1475-the-pfaffian-is-the-odd-function-and-its-spectrum-has-gaps.md) and [session commit](https://github.com/eliottcassidy2000/math/commit/b3501ba5b7fb8d2af22848aeec677299947de655). Archived order-eight exhaustive magnitude spectrum has top values 49 and 35, with 37..47 absent. The following is a literal local distribution at *any* skew-Hadamard center of order n, not a global second-maximum theorem at larger n.

Let n be a multiple of four, q=n-1, S skew with entries ±1 off the diagonal and SS^T=qI. Let M=Pf(S), so |M|=q^(n/4). For flipped set F of unoriented edges, S_F reverses their signs. The exact expansion is

    Pf(S_F)/M = sum over matchings J⊆F of (-2/q)^|J| · ε(J) · (product S_ij for ij in J) · Pf(S[V(J)]).

The empty matching contributes 1. Order each edge by increasing vertex label and list the resulting pairs together; ε(J) is the sign to reorder this list into increasing labels of V(J). This is independent of pair order. Proof: expand the Pfaffian as a multilinear polynomial in the individual skew entries. Selecting flipped increments -2S_ij is possible only on disjoint matched edges. The coefficient divided by M is the signed complementary principal Pfaffian ratio, which by the complementary Pfaffian identity is (-1)^|J| times the associated principal Pfaffian of S^-1 in the same ordered coordinates (with the same matching sign). Since S^-1=-S/q, these two sign factors cancel. Equivalently derive this identity by differentiating the Pfaffian on invertible matrices and expanding the resulting exterior form. This is a named matchings expansion; forgetting incidence loses the second and higher coefficients.

## One flip, many star flips, and the two-flip law

A single flip gives ratio (q-2)/q. Every set of k flips at one vertex, regardless of which neighbors, gives exactly 1-2k/q since its matching number is at most one. Thus along a star the entire signed Pfaffian is a linear discrete ramp; the k=q endpoint is the exact switching sign change.

Two incident flips give q^(-2)(q²-4q). Two disjoint flips on four vertices give q^(-2)(q²-4q+4r) with r = ε(J) product S_ij Pf(S[V(J)]) in {-1,1,3}. On a four-set, the three matching monomials are signs and their sum is the Pfaffian. If its magnitude is 3, all three give r=3. If its magnitude is 1, two give r=1 and one gives r=-1.

Let C be the number of four-sets of Pfaffian magnitude 3. The coefficient of x^(n-4) in det(xI-S)=(x²+q)^(n/2) is precisely the sum of their squared Pfaffians (sum of principal 4-minors). Therefore

    C = [binom(n/2,2)q² - binom(n,4)]/8 = n²(n-1)(n-2)/96.

The **entire labeled radius-two shell** is therefore independent of which skew-Hadamard center is chosen. Counts and signed ratios:
- r=0, incident: n binom(n-1,2).
- r=-1: binom(n,4)-C.
- r=1: 2[binom(n,4)-C].
- r=3: 3C.
For n≥8 these ratios are positive, so the magnitude distribution is also exact. At n=8, magnitudes 17,21,25,33 have multiplicities 42,168,84,84. The first shell has magnitude35 throughout. This recovers the top local rung of the archived spectrum, but the proof does not rule out distant boards lying above it for n>8. At n=12 the signed center magnitude 1331 gives radius-two magnitudes 803,847,891,979 with counts 330,660,660,495. For an arbitrary flip graph of matching number at most two, the same formula is exact with q²-2q·|F|+4 sum r over disjoint pairs in F; no further Pfaffian terms can occur.

## Replay

Use q=7,11,19 Paley centers (adjoin a source to the quadratic-residue tournament mod q). Compute signed Pfaffians by fraction-free elimination: pivot p=A[k,k+1], update remaining A[i,j]=(p A[i,j]-A[k,i]A[k+1,j]+A[k,j]A[k+1,i])/previous_pivot; initial previous pivot 1, swap rows AND columns and adjust sign if pivot zero. Last pivot times sign is Pf. Check the reported ratios by integer multiplication, not floating division. All 378 and 2145 two-flip choices at q=7,11; at q=19, 227 deterministic sampled pairs (enumerate increasing edges indices a<b, retain if (a*binom(n,2)+b) mod79=0); all 40 star ramp positions across the three centers. 2,790 exact checks, no failures. The all-order proof does not depend on Paley existence.

## Cross-links and limits

[Seidel spectrum split](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1470-even-tournaments-are-the-tournament-two-graph-theorem.md) supplies the parity gauge; [sparse Paley flip rank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/paley_sparse_flip_rank_nemenyi_20261210/README.md) retains the support of mutations; [the determinant lens atlas](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/tournament-matrix-classic-results-atlas-codex-s210.md) separates signed cofactor and scalar spectral observers. The new matching read is structurally related to the peer [balanced-score radius classification](https://github.com/eliottcassidy2000/each-problem/commit/2e03113348a8e98a36f5f8072616fadabf96b0a2), but it is not a score-distance bound: it measures mutation support and oriented Pfaffian matching signs. Higher shells depend on six-site and larger principal Pfaffians; local rigidity does not prove global regularity, Chan–Pak, or Collatz. The next question is whether the full three-edge shell law can depend on the center.
