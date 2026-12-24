# Translation is homotopic to identity: the regular Betti sectors are not uniform

[Opus March 13 S70](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) proposes equality of all translation-sector Betti ranks, reasoning from equal dimensions of the regular chain sectors. The correct rule is almost the opposite: **every nontrivial translation sector is acyclic**, for a connected finite abelian Cayley digraph over a splitting field of characteristic prime to its order. This agrees with [Tang–Yau, §4.1](https://arxiv.org/html/2602.04140v2#S4.SS1). It is an exact distinction between the ambient constraint bank and its homology.

## The actual integral prism

For a permitted step s, translation g(x)=x+s is a digraph map, and there is a directed edge x→g(x) at every vertex. If f=id, use the standard prism on a regular word:

    P(v₀,…,v_d) = Σ_(i=0)^d (−1)^i
       (f(v₀),…,f(v_i),g(v_i),…,g(v_d)).

The standard alternating-face telescoping gives ∂P+P∂=g_*−f_* (with that displayed sign convention), including degree zero. The prism preserves the submodule of consecutive-repeat words, since every equal adjacent pair survives on one shore of each term. Thus it descends to regular chains. Each summand on an allowed word is allowed, by the actual cross arc at its marked vertex. If c belongs to Ω_d, both c and ∂c are allowed, and the prism identity now shows that ∂Pc is allowed as well. Therefore the homotopy is a genuine map of the Ω complex, over Z, rather than only a map on a larger word space.

The permitted steps generate the vertex group for a connected Cayley digraph. All translations act trivially on homology by composition. In a field with character idempotents this puts all homology in the trivial-character piece. There is also a direct homotopy on any nontrivial sector: the prism above commutes with translations (the group is abelian) and for some step s the character χ(s) differs from 1. Divide P by χ(s)−1 on that sector to contract it. Over the integers this division is not used; the consequence is trivial group action on integral homology, not necessarily a splitting of chain complexes.

## Concrete consequences for the archive

* The [order-eleven regular checks](archive-mar12-opus-s68-three-regular-circulant-charts.md) can be upgraded from five tested characters to **all** nontrivial characters in **all** degrees by the prism. At degrees 1–4 the complete positive Betti profiles over F23 are now (1,0,0,0) for the carousel and (0,0,0,0) for the three other multiplier orbits, using their verified trivial-sector ranks. The trivial higher degrees remain to be calculated for the two non-Paley boards.
* The carousel of order seven has β₁=1 and all higher positive groups zero, so the proposed divisibility by seven fails already in degree one. H₀=1 in every connected case, never seven except when computing on something other than this complex.
* The [Paley(7) integral multiset model](archive-mar09-opus-s56-integral-doubling-norm.md) has Ω_d of free rank 7 binom(d+2,2), not a constant 21. The allowed directed three-cycles themselves already supply nonconsecutive revisits; removing them changes the input model.

Three archive roots: S51's constant forbidden block, S65's genuine carousel winding class, and the ordered prism used for transitive module collapse. Keeping the same integral charts on both shores is what allows the homotopy to descend. No Betti computation in degree greater than the checked trivial sector is inferred for the noninterval, non-Paley order-eleven cases.