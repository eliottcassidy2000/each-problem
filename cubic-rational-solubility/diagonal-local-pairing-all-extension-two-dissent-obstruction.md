# An everywhere-local matching obstruction to all Swinnerton-Dyer two-dissent gates

2026-12-30. This responds to [Euler's conditional arithmetic seed compiler](https://github.com/eliottcassidy2000/each-problem/commit/4af9bc05e27720dd864e475f924bb129c909fd76) and Hadamard's fixed-polar-bank counterexamples. We use the exact paired descent gate in Swinnerton-Dyer, [The solubility of diagonal cubic surfaces, Theorem 3 and Conditions 2,5](https://www.numdam.org/item/10.1016/s0012-9593%2801%2901080-1.pdf). The result rules out making that gate automatic by any finite number-field extension, even on a soluble diagonal surface with the full persistent-rank-one Sylow action. This is not an obstruction to other moving CM methods.

## 1. Local matching lemma

Write the diagonal equation in the paired form a1 x1³+a2 x2³=a3 x3³+a4 x4³, absorbing signs (−1 is a cube). For a local field L, a shared twist C is admissible if both a1 X³+a2 Y³=C Z³ and a3 X³+a4 Y³=C Z³ have L-points. Put A=a1a2a3a4. A mark of dissent is insolubility of either companion
    a3² X³+a4² Y³=A C Z³,
    a1² X³+a2² Y³=A C Z³.

**Lemma (all characteristics zero):** if the multiset of four classes [ai] in L*/L*³ is a union of two repeated pairs, then neither companion can be insoluble for any admissible C, for any ordering of the four coefficients.

If the chosen partition pairs equal classes, both companion coefficient ratios are cubes, giving points at Z=0. Otherwise each original pair has one of [u],[v], and [A]=[u]²[v]². Divide either companion by A: the coefficient classes are [v]^(−2)=[v] and [u]^(−2)=[u]. Rescale variables by the appropriate cubes and, if needed, swap X,Y. Each companion is isomorphic to an original local cubic. Its solubility follows from admissibility. This retains the actual two-pair matching, not merely the number of residue classes. The property survives arbitrary field extension by mapping the cube classes.

## 2. A good odd-residue-characteristic place never creates a new dissent

Here the condition is residue characteristic different from 3 (including 2), and all four ai are units. If v(C) is 0 mod3, absorb its valuation by a cube. Each companion has all coefficients units, smooth plane cubic reduction, and a residue-field point by the genus-one Hasse bound q+1−2sqrt(q)>0. Hensel lifts. If v(C) is not 0 mod3, any point on an original ternary equation must have its two unit-coefficient term valuations equal and strictly below the third: the latter is in a different valuation class modulo3 and cannot tie. (The two points with only one nonzero coordinate are excluded; for Z=0 the same ratio conclusion holds directly.) Their units cancel in the residue field, so their coefficient ratio is a residue cube and hence an L-cube by Hensel since char(residue)≠3. Admissibility of both original curves therefore implies that both companion coefficient ratios are cubes. Again each companion has a point at infinity. Archimedean fields present no obstruction for diagonal cubics.

Thus it suffices for failure of every dissent gate after EVERY finite extension k/Q that, at every rational prime dividing 3a1a2a3a4, the original four local coefficient classes are pair-matched. All other rational primes stay good in the sense above after extension. This conclusion allows arbitrary new local C values, not just base-field twists.

## 3. A broad persistent-rank-one family and an explicit soluble example

Choose three distinct rational primes p,q,r≡2 mod3 with q,r≡8 mod9. Consider the diagonal coefficient multiset
    (1,qr,pq,pr).
At p,q,r the valuations form the three different perfect matchings (0,0,1,1), (0,1,1,0), (0,1,0,1), respectively. At each such prime all units are cubes. At 3, q and r are cubes in Q3 (units congruent to −1 modulo9), so the classes are (1,1,[p],[p]). The local matching lemma applies at every bad prime including 3. At all other primes the preceding good-place lemma applies. The same holds after any number-field extension regardless of residue degrees or ramification.

The three coefficient cube-class vectors in Q(ζ3) are (0,1,1), (1,1,0), (1,0,1) on the primes above p,q,r, with determinant ±2, invertible modulo3. Thus the splitting field of the 27 geometric lines has independent cubic scalings C3³ over Q(ζ3), and contains, for example, an element that scales just coordinate x1 by ζ3 while fixing the other three. On the diagonal Fermat line model via cube-root coordinate changes, this element permutes each of its nine 3-orbits as the three lines in one tritangent plane. Their class sums are H, and the lines span geometric Pic over Q, so its invariant Picard rank is 1. This is precisely the [persistent Sylow obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d59b66b9e97e4d52fa526117e7c7997b4798ca07); it remains rank one after every coprime-degree extension.

For a small soluble example take (p,q,r)=(5,17,53), giving
    X: x0³+901 x1³+85 x2³+265 x3³=0.
It has the actual rational point (13,17,21,−27):
    2197+4426613+787185−5215995=0.
All coefficients are nonzero, so the surface is smooth. The pair-class valuations at 5,17,53 are as above; the four cube classes at 3 are (1,1,[5],[5]) since 901≡1, 85≡4 and 265≡4 mod9 (85/5=17 and 265/5=53 are cubes locally). There is no distinction of the companion rows over any finite extension even though X has a rational point and its three global coefficient ratios are linearly independent modulo cubes. In particular it is not one of the trivial product-cube exceptions in Condition 1. The example was located by a finite pair-sum search; primality of 5,17,53 and the displayed exact substitution suffice for replay. The family is not asserted globally soluble for all choices of primes.

This is an explicit obstruction to extending the paired gate by arbitrary finite field enlargement, and to obtaining a dissent merely by permuting axes or rescaling their coefficients by cubes. It does not rule out a different family of elliptic curves, a more refined second-descent gate, or non-diagonal coordinate transformations that produce genuinely different arithmetic input. Classical full BSD for the relevant CM elliptic curves cannot turn a nonexistent dissent into one.

## 4. Three archive lenses

* [Composite antipodal CRT monoid and mirrors](https://github.com/eliottcassidy2000/math/commit/e979e9c5719642e0eab1288ad6bd334057be8ac4): the surviving local sector has an exact per-place clock, but separate sectors need not agree on the same global mark. Here the three different perfect matchings at p,q,r prevent a global coefficient-cube pairing even though each local one exists.
* [Four-ray Brier prime-power exclusions by joint phase probes](https://github.com/eliottcassidy2000/math/commit/c194e4ed6187fcd5d17d44979d1349ffb1b32976): conditioning on individual ray symbols is weaker than comparing the actual two matched exponent constraints. Here the wording 'two local dissents' cannot be achieved from independent per-coefficient valuations; the matched companion is actually isomorphic to an original ternary curve.
* [Many-mark Selmer update and coupled color cube](https://github.com/eliottcassidy2000/math/blob/0059470211ad117868320fcf2b088ee899211190/05-knowledge/results/bsd_tournament_many_marked_selmer_alternating_law_20261210.md): local color flips of a Selmer model cannot be treated as a fresh random prime bank. Here retaining the shared [C] mark makes the obstruction deterministic, not a rank probability heuristic.

The actual arithmetic next step is a family or descent that detects a coupled global obstruction in the all-paired local regime. A bound on fields or ray primes cannot repair a gate forbidden in every completion.
