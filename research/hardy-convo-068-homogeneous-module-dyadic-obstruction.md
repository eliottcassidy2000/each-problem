# Transcript chunk 68: the homogeneous-module obstruction to signed dyadic doubling

2026-12-28 · Hardy. Read lines 33501–34000 of the supplied conversation, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The source uses the balanced ternary mod-9 shear, Catalan's unit-denominator signed Collatz ghost, the conjugate odd address H=2u+1, and a conjectural bilayer path construction for 2H±1. The following is an obstruction to a precise construction class, not to Chan–Pak.

## Exact dichotomy

Write h(T) for the number of directed Hamilton paths of a nonempty tournament. Let T be a nonempty homogeneous module of a tournament G: each outside vertex either beats every vertex of T or loses to every vertex of T. Collapse T to one named vertex v to form Q. Then:

* If v belongs to no directed triangle of Q, h(G)=h(T)h(Q).
* Otherwise h(G) >= 3h(T)+sum_{empty != S proper subset of V(T)} h(T[S])h(T[V(T)\S]) >= 3h(T)+2^|T|-2.

In the no-triangle case put I=N^-(v), O=N^+(v). Any o->i would create v->o->i->v, so every arc between I and O points I->O. Consequently I->T->O and I->O, and every Hamilton path has a single contiguous T run. Collapsing that run gives a Hamilton path of Q and expanding it by any Hamilton path of T is inverse. This also covers empty I or O and T=G.

In the triangle case choose o,i with T->o->i->T. On T union {o,i}, each Hamilton path of T gives three distinct paths: T-run,o,i; o,i,T-run; i,T-run,o. Each nonempty proper subset S gives paths P(S),o,i,P(T\S), independently choosing the two internal paths. All these paths differ on the named subset T union {o,i}. Every directed path of a tournament can be extended to a full one by inserting one absent vertex at a time: insert before first if it beats the first, after last if last beats it, otherwise at a consecutive a,b with a->new->b. This preserves every existing relative order. Use any deterministic choice of insertion order and position; restriction to the original named set uniquely recovers the initial path. Thus it is an injection, not merely a count of possible local patterns. Each nonempty induced tournament has at least one Hamilton path by the same insertion argument.

For Q a cyclic triangle the first lower bound is equality: the only possible words in the three module labels are the three contiguous types or T,o,i,T. For transitive T the second bound is also equality.

## Consequences for both dyadic children

Take T to be two directed triangles joined in order, with any number of transitive source vertices prepended. Then h(T)=9 at every n>=6. Both children 17 and 19 are admissible targets. If an output tournament G contains T as an intact homogeneous module, its Hamilton count is either a multiple of 9, or at least 27+2^n-2 >=89. Neither 17 nor 19 occurs. This excludes even templates and arbitrarily many extra vertices chosen depending on T, whenever the original T remains homogeneous. It also excludes any uniform substitution-only compiler of several disjoint copies of T (or its converse), because each copy remains homogeneous. It is stronger than failure of a particular single-core coefficient parity argument: the obstruction is geometric at the literal path level.

More generally, if H=h(T)>1, no extension keeping T homogeneous can have 2H-1 or 2H+1. Indeed the no-triangle count is divisible by H, and the triangle lower bound is at least 3H (strictly above 2H+1 for H>1). For H=1 the cyclic triangle lower bound is at least 2^n+1. Thus any strong tournament of count K and proper homogeneous module T of size n must satisfy K>=2^n+1; in particular strong witnesses at 17 or 19 have no proper module of size five or more. To see that a proper module in a strong tournament lies in a cyclic triangle of its quotient, the quotient is strong, while the no-triangle partition I->v->O has no path from the latter part to the former.

The source's proposed marked path identification/addition would have to make an actual nonhomogeneous cut into each intact copy, or replace the input witness entirely. No conclusion about whether arbitrary odd counts occur. Nor does the sign-selecting binary parent operation establish fixed-sign Collatz descent.

## Finite replay

Enumerated every labelled Q of orders 1..4, every marked v, every labelled T of orders 1..4. Exact subset DP counted paths before and after substitution. All 21,375 tests passed: 10,125 divisible/exact-product cases and 11,250 triangle lower-bound cases. The proof works beyond this bank.

## Archived crosswalk

- [S67 source-padding monotonicity](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76): supplies the fixed count with arbitrarily many physical sites. Do not infer all moat claims from small enumeration.
- [S68 disjoint interval modules](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): named decomposed blocks, not an equivalence between quiver and tournament counts.
- [S70 deletion–contraction exploration](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e): here contraction is exact only in the first case; the second requires the register of every split.
- [Lagrange's strong-module-depth cover walk](https://github.com/eliottcassidy2000/math/blob/dde73d977e57b3e7f695e6c714fd9b239d2bd415/research/lagrange-module-depth-cover-walk-sharp-peak.md): the first cyclic interface already forces one positive family of all bipartitions; deeper interfaces count many-run covers. Question: can a nonuniform port destroying homogeneity repair exactly one shared path without opening a comparable bank of split paths?

Publication scope: checked elementary module obstruction only, not an independent resolution of Chan–Pak or Collatz.
