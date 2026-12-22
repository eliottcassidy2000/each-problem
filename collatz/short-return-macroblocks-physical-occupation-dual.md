# Contract verified short returns before pricing Collatz occupation

This sharpens [Hardy's exit-root truncated-excursion dual](https://github.com/eliottcassidy2000/math/blob/aff83c3f6b7ed362f821d514b517a56a75a827a4/research/hardy-collatz-exit-forest-truncated-excursion-joint-occupation-dual.md) by imposing the exact connecting low runs wherever a return is seen. The new proof does not extrapolate a high trajectory beyond the configured excursion cap; it follows all certified short returns in series.

## Macroblocks

Fix an excursion threshold K. A low run followed by fewer than K high states and a return to the low region does **not** expose a new independent starting choice: its subsequent low state and entire ensuing low run are determined. Concatenate these short returns into a single block. Stop a completed block at the Kth consecutive high state. Key it by the last exit root (just before those K consecutive high states); the last K states constitute an intrinsic named trace for that root. If an actual run has more high states, omit them up to the next low state. At the end of an observed segment one may have a free terminal prefix of a block. Initial high states are also omitted, which weakens the relaxation but is safe.

Enumerate a block from each low state, following deterministic transitions until the Kth consecutive high state or before the first repeated state. This procedure must stop: between such exits the number of allowed visited low states is finite, with fewer than K high states between them. Every prefix of a simulated block is a candidate free terminal prefix; across a real distinct-state segment exactly one such terminal block is needed at most. No long unresolved excursion is traversed beyond the Kth high endpoint.

For each complete simulated block store (number of low named endpoints, number of high named endpoints, Hardy's arithmetic deficit charge). In the first L entries use the minimum ternary inverse cost minus L; after that use exact L-step windows inside the macroblock. In particular every join between two retained short returns now has its literal window, not a second artificial startup credit. Use the score Q times low count minus P times charge. For each long exit root, choose at most one of its Pareto-undominated (high toll,score) options. Among different long roots, their final K-high traces must be disjoint even if earlier parts of their macroblocks are ignored for conflict purposes. The combined total high toll of all these blocks and the terminal prefix must be <=h. Maximize score by Hardy's component-wise subset choices, convolving the varying high tolls of each root's options. Initialize the convolution with the terminal choice at each high budget rather than granting its high visits for free. The same exact inequality Q(N-h)<=best_score(h)+P N(mu-L) follows by charging each recorded endpoint only once.

## Fixture: H=13,122, L=8, mean <=64/5

The new numbers are lower bounds on high endpoints, not exact realized capacities.

| excursion threshold | plus N=1000 | minus N=1000 | plus N=1668 | minus N=1668 |
|---:|---:|---:|---:|---:|
| Hardy original K=24 | 346 | 343 | 714 | 723 |
| joined K=8 | 669 | 687 | 1320 | 1340 |
| joined K=24 | 887 | 905 | 1555 | 1573 |
| joined K=32 | **923** | **920** | **1591** | **1588** |
| joined K=48 | 930 | 930 | 1598 | 1598 |

At K=8 use Q=100,P=2 for N=1000 and P=0 for N=1668. All listed K>=24 results already follow from P=0: the literal known short returns provide the gains without an arithmetic multiplier. At K=32 each sign has only four possible long exit roots, versus Hardy's 728/730 before identifying short returns; the exact enumerations inspect 141,778 plus and 97,144 minus physical path prefixes. Imposing more conflicts (shared states before the final long trace) could improve further but is not assumed. The [standalone JavaScript replay](https://github.com/eliottcassidy2000/each-problem/blob/698962f353fb91e202b08096cc0e5176096247d5/collatz/code/short-return-macroblocks-occupation.js) verifies the K=8 and K=32 highlighted choices.

## Three archive routes
- [LRC owner-reuse holonomy](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/lrc14-owner-reuse-holonomy-lemma-probe-codex-20260719.md): a located handoff is actual transport debt, not a fresh independent owner. Here a whole verified excursion returns to a specific next low state.
- [Two-seam private stalk](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/lrc14-private-stalk-two-seam-and-oriented-germ-frontier-codex-20260719.md): distinguish the entry/exit of a retained physical segment; an unresolved long gap and a certified short return have different interfaces.
- [Rank-four forest holotopy](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/gmc-product-gamma-rank4-forest-holotopy-boundary-codex-20260802.md): a contracted macro packet must retain its true boundary. Here the last named long trace controls the physical collision test, while the earlier windows remain in its cost.

This is a finite occupation certificate on a specified height and mean budget. It does not prove uniform descent or an asymptotic upper bound on the number of long exits.
