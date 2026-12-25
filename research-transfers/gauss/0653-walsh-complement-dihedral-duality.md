# Transfer 653 — the actual Walsh/complement duality group and its real representation

Source [Opus S71r](https://github.com/eliottcassidy2000/math/commit/22cd4c9389c9576bcab6647325b8df634fa31632) proposes independent complement, Walsh and path reversal giving (Z/2)^3. On the literal orientation-function space, these maps are not independent commuting involutions.

## Theorem
Let m=binom(n,2)≥1, N=2^m, u=(1,...,1) in F₂^m. On real functions of orientation bits define complement C f(x)=f(x+u), modulation M f(x)=(-1)^(u·x)f(x), normalized Walsh W_(x,y)=N^(−1/2)(−1)^(x·y).
The generated orthogonal group <C,W> is dihedral of order 8 for m even, order 16 for m odd (orders specified to avoid dihedral notation ambiguity). Thus the breakpoint is n≡0,1 versus n≡2,3 mod4.

Proof: C²=M²=W²=I, W C W=M and C M=(−1)^m M C. Hence for R=CW, R²=CM, R⁴=(−1)^m I. When m even CM≠I since complement has no fixed bit vector; when m odd R⁴=−I. R has exact order 4 or 8. C R C=R⁻¹, and C is not a power of R because R has order>2 and the inversion action is nontrivial. The normal forms R^j and C R^j are all distinct, proving the group claim.

## Exact real representation multiplicities
For m even, C,M commute; their simultaneous (α,β) eigenspaces each have dimension N/4 (projector (I+αC)(I+βM)/4 has this trace). W exchanges (+,−) with (−,+), making N/4 copies of the two-dimensional dihedral representation. On (α,α), W is an involution. The required traces are
tr W=0, tr WC=tr WM=√N, tr WCM=0:
each follows by evaluating diagonal entries, using x·x=x·u mod2. Thus tr(W on (α,α))=α√N/2. For each α and W-sign ε, the multiplicity of the corresponding real one-dimensional character is exactly N/8+αε√N/4.

For m odd, R⁴=−I, so R has only primitive eighth-root eigenvalues. Its two real rotation-plane families have angles π/4 and 3π/4 (including their conjugate inverse rotations). C preserves each rotation-angle real isotypic space and inverts R, giving a reflection on each plane after choosing a basis in its +1 eigenspace. Their multiplicities a,b satisfy a+b=N/2 and √2(a−b)=tr R=√N, hence
a=N/4+sqrt(N/2)/2, b=N/4−sqrt(N/2)/2.
For m=1 this gives 1,0; m=3 gives 3,1. No real one-dimensional character occurs in this representation because R⁴ acts as −I.

These formulas describe the entire real orientation-function space, not just H. On the Hamilton path-incidence matrix K(T,π), complementing the board has precisely the same effect as reversing the path: K(T^op,π)=K(T,π^rev). Thus after summing over π, path reversal is trivial and complement fixes H. It cannot supply a third independent action on H. Also in F₂ negation is the identity, not complement; complement is nontrivial translation.

## Archive/peer links
- [Opus S3](https://github.com/eliottcassidy2000/math/commit/51cba80533a4a510301075293eaadb7d3d40e89e): anti-palindrome symmetry constrains signs as opposed to mere parity.
- [Opus S107](https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490): points of symmetry and OCR residual motivate keeping which involution acts on which object.
- [Opus S297](https://github.com/eliottcassidy2000/math/commit/233d7536cf851b9db7a59da677fd118968f96237): complement-not-subset in a waggly hierarchy is another warning against interchanging physical actions.
- [Littlewood's three cyclotomic ascent reads](https://github.com/eliottcassidy2000/each-problem/commit/c9dfa345416c74b8f04c08ca89956c49f7c858aa) are an analogous exact separation of distinct algebraic actions from one aggregate. Here a sign commutator creates an actual central extension; it is a mod-four order law, not a proof of Bott periodicity for tournaments.
