# Transfer 1533 — perfect matching Walsh vanishing holds at every fugacity, on every crossing chart

Source [Oracle May16 S2](https://github.com/eliottcassidy2000/math/commit/34053d3a6ae56dc3159139c9bfd49c05a5c3cc5d) proves the staircase top Walsh vanishing for H and asks whether it holds at other fugacities. The supplied path-block proof has a faulty step: fixing block order does not make *all* internal block orientations valid (for example, with two staircase blocks and their 0-before-1 order, a tail low vertex cannot point to a head high vertex). The conclusion follows from a stronger parity theorem.

## Odd-cycle Walsh degree theorem

Fix an n-vertex tournament chart with all arcs fixed except a named matching of m pairwise disjoint arcs, with m≥1. For assignment a∈{0,1}^m let P_a(x)=I(Ω(T_a),x) count packs of directed odd cycles by number of cycles. Form the signed polynomial

W_M(x)=Σ_a (−1)^|a| P_a(x).

Then

deg W_M ≤ min(floor(n/3), n−2m)

(if the polynomial is zero interpret its degree as −∞). In particular:
- When n=2m, **W_M(x)≡0** at every fugacity, on *any* fixed crossing chart.
- When n=2m+1, W_M(x) is x times the signed count of directed Hamilton cycles containing the whole matching.
- At x=2, using the odd-cycle factorization, the perfect-matching contrast of Hamilton path count vanishes.
- For a Walsh coefficient supported on any subset S of a larger matching, the identical bound with |S| in place of m holds after summing or averaging the unmarked bits.

Proof. Exchange summation over bit assignments and over named packs of disjoint odd cycles (orientations of cycles are part of the pack). A fixed pack constrains precisely the arcs it traverses. If it does not traverse some marked pair arc, its contributions with that free bit 0 and 1 cancel. Thus each surviving pack traverses all m marked arcs. Both endpoints of every such arc lie in the same cycle, so each cycle contains an even number of marked endpoints. Since every cycle has odd length, each uses at least one of the n−2m other vertices. The cycles are disjoint, so their count is at most n−2m. Every odd cycle also has length at least 3, giving the other bound. The constant coefficient cancels for nonempty M. When exactly one vertex is unmarked, a surviving pack must be one odd cycle containing every matched endpoint and the unique unmarked vertex, hence a Hamilton cycle. The signed count then includes precisely the sign of its required marked orientations. The same exchange for a partial contrast proves the subset claim. QED.

This is more than a vanishing at the oblong value x=2: all coefficients vanish in the perfect-matching contrast, so evaluations x=1,2,6,12, arbitrary rational/real/complex fugacities, and even the formal polynomial itself are identical across the alternating parity sum. No special staircase structure is needed. For a partially marked odd/even extension we know a literal degree ceiling rather than just an evaluated cancellation.

## Examples and archive connections

At order 4 the two marked disjoint arcs of the staircase generate the four P_a at x=2, and 1−3−3+5=0. The theorem explains this without assuming every block orientation yields a valid path. At order 3 with one marked arc and fixed other arcs forming a directed triangle for one of the two orientations, W_M=±x, so the n=2m+1 linear case need not vanish. The n=2m statement follows by parity of every individual odd cycle, not by a peculiar numerical cancellation.

Three archive lenses: [fugacity-axis and vanishing source](https://github.com/eliottcassidy2000/math/commit/34053d3a6ae56dc3159139c9bfd49c05a5c3cc5d), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), and [the directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e). The [peer's marked matching displacement](https://github.com/eliottcassidy2000/each-problem/commit/d14555c26f7f618be0e98e897e2a5a85dacfc699) suggests retaining the names of the physical arcs; here doing so makes their endpoint parity exact. The argument is for odd-cycle packs, not unrestricted cycle packs or a Chan–Pak solution.

Independent proof audit PASS, including arbitrary crossing charts, subset Walsh coefficients, and the one-unmatched Hamilton-cycle case.
