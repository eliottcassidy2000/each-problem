# S6076 — quantitative adjacency rarity across the Heegner height fibers

Source: [CLASS-GROWTH](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_heegner_selector_20261122/CLASS-GROWTH.md). It establishes physical unit seams at five CM midpoints and at rounded 33506, with different eventual ordinary class-counting polynomial degrees on both sides. Combine the archived [unit-edge grammar](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_arc_fiber_grammar_20261122) and [S6062 typed walks](https://github.com/eliottcassidy2000/each-problem/commit/1124d724b2fc47727720a1c025e41f3953911226) to quantify the distinction between a physical edge and the abundance of its scalar fibers.

## Exact ordinary and marked adjacency series

Fix odd h≥5 and h+2 with a physical unit edge. All marked unit edges have one common nontrivial strong core (both orientations strong) and exterior singleton runs. Let B_h(z) enumerate distinct strong h-isotypes admitting at least one +2 flip, and B_(h+2)(z) enumerate distinct strong h+2 isotypes admitting at least one −2 flip. Each is a finite polynomial by the strong-order cap. Let C(z) enumerate pairs of ordinary strong isotypes in the simple quotient adjacency relation (one pair counted once, even when several distinct marked arcs connect them); again finite. Let P(z) be the source's polynomial counting simultaneously marked physical edges including parallel choices. All polynomials here are nonzero.

At order n the number of ordinary h-classes having a neighbor at h+2 is exactly [z^n]B_h(z)/(1−z)^2; analogous for the other endpoint. The count of adjacent ordered pairs of ordinary classes is [z^n]C(z)/(1−z)^2, while marked pairs use P(z). Indeed normalizing the physical edge strips the identical number of exterior singletons at either end, on both graphs. The outside lengths and the two strong core isotypes are intrinsic to an ordinary pair, so no duplicate arises across different normalizations, and every such pair with the same padding lifts. Any adjacency edge incident to a reducible host with multiple nontrivial SCCs is excluded here by the archived unit-edge core theorem. The three series become exact affine functions of n as soon as n exceeds their largest core order: B_h(1)(n+1)−B'_h(1), and similarly.

Let a_n(h)~A_h n^d_h with A_h>0 be the source's full scalar class count. Its leading coefficient is explicit: the sum over ordered strong-type words at maximal component count d_h, divided by d_h!. Thus:
- Uniform ordinary h-class has a unit neighbor with probability ~ (B_h(1)/A_h) n^(1−d_h).
- Uniform independently chosen ordinary classes at h and h+2 form a quotient edge with probability ~ (C(1)/(A_h A_(h+2))) n^(1−d_h−d_(h+2)).
- Uniform labelled orientations of those heights have literal adjacency probability ~ (P(1)/(A_h^* A_(h+2)^*)) n^(1−d_h−d_(h+2))/n!, where A_h^* uses each strong-type word weighted by the reciprocal of its automorphism order (then divide by d_h!). The numerator is n! times [z^n]P/(1−z)^2 because every simultaneously marked pair is rigid: common automorphism order divides gcd(h,h+2)=1. Labelled tournaments individually need not be rigid. This last probability concerns independent labelled choices on the same fixed vertex set, not quotient adjacency or two classes conveniently relabelled.

All leading constants are positive, although obtaining their numerical values requires the bounded strong-core enumeration, potentially enormous. Degrees alone determine the decay exponent.

## Exact Heegner exponents

| midpoint | d_- , d_+ (source) | endpoint eligibility powers n^-a,n^-b | independent ordinary pair probability exponent |
|---|---|---|---|
|J11|3,2|2,1|4|
|J19|3,2|2,1|4|
|J43|3,5|2,4|7|
|J67|1,4|0,3|4|
|J163|4,3|3,2|6|
|33506|2,5|1,4|6|

An exponent 0 means a positive limiting fraction B_h(1)/A_h (not necessarily 1). In particular at J67 the lower prime height has linear ordinary class growth, so successful lower core types retain a positive fraction even under indefinite padding. The upper quartic fiber has eligible fraction of order n^-3. This is a literal asymmetry of its two scalar ensembles beside the same actual edge, not a claim that the isolated target lacks representatives.

At J163−1, the source's 384 oriented four-factor words at order44 give A_h≥384/4!=16. More exactly these 384·C(n−40,4) classes belong to the four-SCC stratum and therefore NONE can take a unit step to J163+1. At the physical 58-vertex seam both lie in the disjoint one-core stratum, so padding the scalar factor witnesses cannot replace that edge. This explains why increasing the population by products does not increase the physical unit-seam population at their scalar heights.

Three roots: prime-factor degree of scalar class series, the four-factor/converse 384-fold lower Ramanujan construction, and the nine-prime Heegner reciprocity frame. Kaczynski's sparse-reversal entropy lower bound and Littlewood's actual orbit-character formulas distinguish labelled multiplicity from underlying object; the present exponents give an exact version at fixed CM heights. This is an asymptotic of n at fixed h, not h→∞; it proves neither Chan–Pak nor anything about unknown Heegner or Fermat primes.
