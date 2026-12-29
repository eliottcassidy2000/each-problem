# Transfer 909 (S401): rigidity of the clearance carrier and exact quarter-balance obstruction

Source opus:2026-07-20:S401, [59adc8223c1b90a7201fbc5c0e48a7b21ccbf4da](https://github.com/eliottcassidy2000/math/commit/59adc8223c1b90a7201fbc5c0e48a7b21ccbf4da). The source distinguishes the nonfree reflection from the free half-rotation, which is odd on centered odd-speed clearance coordinates but does not preserve the whole minimum. We strengthen this to an affine rigidity theorem, and identify a sharp arithmetic obstruction to simultaneous quarter-balancing. This does not solve general Lonely Runner or LRC(14).

## 1. Every physical character is visible in the lower envelope

Let V be a finite nonempty set of nonzero integer characters on T^d=R^d/Z^d, ignoring duplicates up to sign. Put F_V(x)=min_{v∈V}||v·x||. Then the set of gradients of F_V on open linear patches is exactly {±v:v∈V}. Consequently F_V determines the entire unsigned character bank.

Proof: each local affine piece of each norm has gradient ±v, and a finite minimum cannot acquire a different gradient on an open linear patch. Conversely for a fixed v, write v=k u with u primitive and k>0. On the torus hyperplane u·x=1/k modulo 1, choose a point outside the zero sets of all nonparallel characters. This is possible because they restrict to nonconstant characters on the connected primitive hyperplane (in d=1 there are no nonparallel ones). Parallel characters e u vanish there iff k|e, in which case |e|≥k. In a sufficiently small neighborhood, the nonvanishing characters remain separated from zero; all vanishing parallel characters have at least the slope magnitude k. Thus the minimum near the hyperplane on each side really is ||v·x||. Both gradient signs occur. This proof includes nonprimitive characters and does not assume every speed is active at a global maximizer.

Let L=span_Z(V). An affine torus automorphism x↦Ax+b, A∈GL(d,Z), preserves F_V exactly iff
`A^T(±V)=±V, and b∈L^⊥={b:v·b=0 mod1 for every v∈V}.`
Indeed gradient comparison yields the first condition; then it suffices to consider translations. On a positive-gradient patch of a given v, F_V(x)=v·x−j for some integer j (use a local lift of x). Shrink to a subpatch where F_V(x+b) is affine; it must have the same gradient, so it equals v·x+v·b−j' with j' integer. Equality forces v·b∈Z. Conversely either stated operation preserves the norms as a bank.

In particular on the effective character torus, whose character lattice is L expressed in a basis, every preserving affine transformation fixes the origin. There is no free affine involution preserving the clearance there. In one dimension the original torus's exact translation periods are (1/g)Z/Z with g=gcd(V); for a primitive speed bank only identity and reflection survive among affine symmetries. An affine action on a larger torus may act freely along a redundant fiber, but that fiber carries no clearance information. This is a statement about AFFINE automorphisms, not all nonlinear homeomorphisms or merely transformations of Argmax.

## 2. Full criterion for translated equivariant sign tests

The archive's [THM-1395](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df) uses an elementary abelian group G of independent half-translations on T^d. Each real coordinate of an equivariant map has a prescribed sign character c_i∈G^*. The actual sharp criterion is **every such continuous equivariant map has a common zero iff the c_i are linearly independent over F₂**. Mere distinctness is not sufficient.

Independent case: quotient T^d/G is a torus. Its covering homomorphism onto G is surjective, so the c_i give independent degree-one mod-two classes on the quotient. The sum of the real sign lines has top Stiefel–Whitney class their exterior product, nonzero precisely for independent classes. A zero-free equivariant map would give a nowhere-zero section, contradiction. This is the existing cohomological method in the source, with the dependence boundary made explicit.

Dependent case: choose independent characters from the list, lift them to integer torus characters l_i (the mod-two character restriction map onto G^* is surjective for independent half-translations). Choose one dependent c_j and lift l_j as the literal sum of its contributing basis lifts. Set f_i(x)=cos(2π l_i·x) for the basis entries and f_j(x)=cos(2π(l_j·x−1/8)). Give remaining coordinates arbitrary cosine lifts with the specified sign. The equivariance holds since half-translation changes each phase by 0 or 1/2. If the basis coordinates vanish, each corresponding phase is an odd multiple of 1/4, so l_j·x is a multiple of 1/4. The shifted test f_j vanishes only at 3/8 or 7/8, contradiction. A zero character may instead simply be constant 1. Thus dependence always permits a zero-free continuous equivariant map, even with just one harmonic per coordinate. This is an explicit sharp obstruction, not an inference from vanishing of a characteristic class.

## 3. Actual centered runner tests: parity of INTEGER relations

Now fix the actual physical characters v_1,...,v_s, not freely chosen lifts. Let
`R={a∈Z^s: Σ a_i v_i=0}`.
The simultaneous equations ||v_i·x||=1/4 are solvable iff every a∈R has even Σ a_i.

Indeed multiply the phase equations by two: 2v_i·x=1/2 mod1 for every i. A relation must annihilate this vector in T^s, giving necessity. Conversely the assignments v_i↦1/2 define a well-defined homomorphism L→T exactly under this parity condition. Extend it to Z^d using Smith normal form (division is possible in T), then halve its argument to solve the original equations. Equivalently, the image of T^d under the integer character matrix is the subtorus annihilated by R. If the character lattice has rank k and index D in its saturation, the entire solution set has 2^k D connected components of dimension d−k: the kernel of the matrix with rows 2v_i has those nonzero Smith factors. In dimension one the criterion is that all normalized speeds v_i/g are odd, and the solutions are the 2g points (2j+1)/(4g).

There is a **sharp quantitative law when R has rank one**. Let a generate R primitively, and define
`Δ(V)=min_x max_i | ||v_i·x||−1/4 |.`
If Σa_i is even, Δ=0. Otherwise
`Δ(V)=1/(4 Σ|a_i|).`
For the lower bound choose signed errors e_i representing 2v_i·x−1/2 in [−1/2,1/2]; |e_i|=2| ||v_i·x||−1/4|. The relation forces Σa_i e_i ≡1/2 mod1, so 2Δ·Σ|a_i|≥1/2. To attain it put e_i=sgn(a_i)/(2Σ|a_i|). Then Σa_i(1/2+e_i) is integral. Since the entire relation lattice is generated by a, the vector of target phases (1/2+e_i) lies in the character-matrix image. Pull back and halve as before. This gives an exact optimum and an actual torus point, not just a certificate from a scalar moment.

For two scalar speeds u,v after division by their gcd, the primitive relation is (v,−u). Thus normalized opposite parity gives exact quarter-defect 1/[4(u+v)]. With normalized equal odd parity it vanishes. For any rank, every odd-sum relation provides the same lower bound; simultaneous attainment among competing relations remains open.

## 4. Archive/peer bridges and scope
- [S4 subtorus relation-height certificate](https://github.com/eliottcassidy2000/math/commit/94a3897c59aeeb0cee79072e274f9363c86fb53c): the relation lattice measures the actual phase restrictions; here odd coefficient sum, not a height-only singular-series bound, determines exact quarter feasibility.
- [S78 danger-cover topology](https://github.com/eliottcassidy2000/math/commit/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad): separates the measure-weighted nerve from genuine pointwise symmetry. Our gradient recovery rules out any extra affine symmetry of the actual minimum on its effective torus.
- [THM-1395 independent half-translations](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df): the companion cosine construction closes the dependent-character side, showing that distinctness alone cannot give the universal zero conclusion.
- The [peer's missing-bit Cayley seam](https://github.com/eliottcassidy2000/each-problem/commit/7df7890529cf1f088c7fd49a4bff2537a90786cc) likewise retains the physical register and separates projective symmetry from lifted action. Our odd relation is a literal lost phase bit. The six-carrier shifted result and seven-carrier zero-uniform-margin example in Slack are separate geometric advances, consistent with preserving actual phase constraints.

Replay: 435 two-speed banks 1≤u<v≤30, exact rational breakpoint/intersection minimization confirmed the quarter deviation; 120 three-speed banks from 1..10, tested actual piecewise linear breakpoints and their translates for every candidate zero-period, confirmed exact gcd periods (555 total checks). A coarse common rational sample alone was insufficient, so the replay uses every intersection of the affine pieces as well as their ends.

Next: characterize multi-relation banks for which the maximum of the single odd-relation lower bounds is attained; there may be a genuine integrality gap when the named relations compete. No assertion that quarter-balancing is equivalent to unrestricted LRC.
