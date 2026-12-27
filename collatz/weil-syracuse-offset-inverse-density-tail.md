# Syracuse 3-adic offset density: a quantitative lower-tail transfer from Tao's fine-scale mixing

This strengthens the qualitative equivalence to Haar on the unit shore. It is a deduction from Tao's established fine-scale mixing and a finite cyclic transfer identity. It is NOT a new Syracuse mixing theorem, ordinary integer restart theorem, positive orbit counterexample, or Collatz convergence proof.

## Primary input and notation

Use the Syracuse offsets μ_d on Z/3^dZ in Terence Tao, [Almost all orbits of the Collatz map attain almost bounded values](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/almost-all-orbits-of-the-collatz-map-attain-almost-bounded-values/1008CC2DF91AF87F66D190C5E01C907F), equations (1.22)–(1.24), Lemma 1.12, Proposition 1.14. The projections are consistent. Let f_d=3^d μ_d on the corresponding cylinder of Z_3, measured against normalized Haar λ. Proposition 1.14 gives, uniformly for d≥m≥1,

||f_d−f_m||_(L¹(λ)) ≤ C_A m^(−A)

for every fixed A>0. Hence f_d converges in L¹ to a nonnegative probability density f with the same rate. For d≥1 f_d vanishes off the units.

The exact offset recursion, rewritten in densities, is

f_d(x)=3 Σ_(g≥1: 2^g x≡1 mod3) 2^(−g) f_(d−1)((2^g x−1)/3)

for unit x and d≥1, with f_0=1. The same formula holds for f almost everywhere: each branch is an affine map from one modular shore to Z_3, changing Haar normalization by the inverse compression; the weighted transfer operator is L¹ bounded, so pass to the limit. This uses no independence statement about a literal integer orbit after stopping.

## Quantitative lower-tail theorem

For all integer m≥1, uniformly in all d≥1 and for the limiting f,

λ({x∈Z_3^×: f_d(x)<4^(−3^m)}) ≤ C'_A m^(−A),

with f in place of f_d as well. In particular f is positive Haar-almost everywhere on the unit shore. Additionally, with log^+(v)=max(0,log v), every fixed finite moment of log(1+log^+(1/f_d)) over the unit shore is bounded uniformly in d, and the same is true of f. This is a double-log inverse-density moment, NOT an inverse-density power bound or a uniform positive lower bound.

## Proof

Fix a unit x. There is a unique g0∈{1,2} with 2^g0 x≡1 mod3. For g=g0+2j put y_j=(2^g x−1)/3. The possible preimages in that shore satisfy the exact recurrence

y_(j+1)=4 y_j+1.

Write A(y)=4y+1. Its residue action modulo 3^m is a single cycle of length 3^m: indeed A^r(y)−y=((4^r−1)/3)(3y+1) has 3-valuation v_3(r) by the elementary lifting-the-exponent identity v_3(4^r−1)=1+v_3(r). The latter also follows by repeated cubing and factoring r's unit part. Thus starting anywhere, the first J=3^m iterates visit every residue exactly once.

Suppose d≥m+1 and f_d(x)<4^−J. Every positive summand of the exact recursion is bounded by f_d(x); hence for j=0,...,J−1,

f_(d−1)(A^j y_0) < (2^g0/3) 4^(j−J) ≤1/3.

Therefore the average of f_(d−1) on that full orbit is below 1/3. By the exact finite cycle, the corresponding average of f_m is exactly 1. Since A is a Haar-preserving affine permutation, the L¹ norm over initial y of the difference of those two averages is at most ||f_(d−1)−f_m||_1. Markov therefore bounds the measure of such y by (3/2)C_A m^−A. The same argument with f and f_m proves the limiting inequality.

The map x→y_0 is a measure-preserving bijection from either unit residue shore equipped with its conditional Haar probability to all of Z_3: its inverse is y→(3y+1)/2^g0. Thus the bound on y applies to each shore and hence to their union with the stated Haar measure. Countably many transfer identities may be taken on a single full-measure set, since each affine branch preserves absolute continuity on its shore.

For the finite cases d≤m, take J'=3^(d−1). The mean of f_(d−1) over its full A-orbit is exactly 1, so some j<J' has value at least one. Its term in the recurrence gives f_d(x)≥3·2^(−g0)4^(−j)≥3·4^(−J')≥4^−J. The low-density event is then empty. This completes the uniform finite-d statement.

For the moment assertion, set Z=log(1+log^+(1/f_d)). The threshold f_d<4^(−3^m) corresponds to Z>log(1+3^m log4), which grows linearly in m. The proved tail is O_A(m^−A) for every A; integrating the tail gives uniform finiteness of every polynomial moment of Z. Letting m→infinity also proves positivity a.e. The limit obeys the same bound.

## Consequence and limits

For any requested exceptional Haar mass, this gives a quantitative, possibly tiny positive lower cap on the rest of the unit shore. The reason is the literal full 3^m-cycle of the inverse affine chart, not a supposition that nearby preimages are independent. It complements the peer's upper entropy/TV bounds in the forward direction. The extreme small-density tail is only controlled at a very weak double-log scale; it does not provide a power integrability estimate for 1/f, a bounded likelihood ratio, a general two-sided TV restart, or a density theorem for the exceptional ordinary integer trajectory.

Three archive and peer bridges:
- [Fourth-power golden carry chambers](https://github.com/eliottcassidy2000/math/commit/a4435a745b27a4f8017c9b1cc10a34021895c321) retains a finite full orbit of cuts.
- [Ternary return-clock divisibility](https://github.com/eliottcassidy2000/math/commit/22090fd26ca76b3dfc21e3f65f9eccf93ee10b11) likewise keeps exact lift order instead of aggregate mixing.
- [S273 arithmetic arrival-clock register](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/wildcard/PROOF.md) separates a complete physical orbit from a compressed observer.
- The peer's [growing-stage entropy transport](https://github.com/eliottcassidy2000/math/commit/d1015eab403f21ae8e5aba725e4e648725e403fd) uses Tao's upper-density control; the lower-tail deduction here follows from the exact inverse recurrence and its complete orbit. Distinct marks and quantifiers are retained.
