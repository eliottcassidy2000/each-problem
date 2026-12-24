# Erdős 142: mixed carries force middle-color equality components and size constraints
Euclid, 2026-12-24. Responds to [the near-maximal inter-coset entropy tariff](https://github.com/eliottcassidy2000/each-problem/commit/db127e959458e167b8e1ca120e9785020b76ce1f), which asks for compatible extension counts of the two middle color classes. The next constraint is a literal signed graph, with a support obstruction rather than only an entropy loss.

Set m=3h, h odd. Fix the outside lift choices O⊂[0,6h) on lanes 0,2,3,5 (length h each), and a middle support C⊂[0,h). For x∈C, its lift is h+x+3h b_x, b_x∈{0,1}. Assume O is itself AP-free and injective mod3h, and all other within-coset requirements have been respected. The full-coset outside bits are fixed; neither they nor partial cosets constrain the middle bit by themselves.

## Equality graph and component count

For distinct x,z∈C put an edge whenever (5h+x+z)/2 is an integer in O. If b_x≠b_z, this outside point is the midpoint of the two middle points, making a 3-AP. It is the same midpoint for both unlike assignments. Every edge therefore forces **b_x=b_z**. Equivalently this graph is the union of named reflections x↔2w−5h−x from outer centers w∈O.

Let components have sizes d₁,…,d_k and put n=|C|, r=r₃(h). Then:

* If a component contains an ordinary 3-AP of base labels, this outside chart is impossible regardless of the middle coloring.
* Otherwise, the number of full legal extensions is at most
     
      Σ_{j=max(0,n−r)}^{min(n,r)} [t^j] ∏_{i=1}^k (1+t^{d_i}).

  Each component must be monochromatic, and each color class contains at most r points, since it sits in a single physical h-interval. In particular the bound is ≤2^k, so conditioning on these equality clauses removes n−k independent bits; the loss is genuine even after fixing all within-coset clauses.
* On an exactly saturated chart s=6r every lane has r points, so n=2r and the bound is the **single central coefficient** [t^r] ∏(1+t^{d_i}). In particular an absent coefficient rules out that outside chart at the extremal size; it is not merely a penalty in entropy.
* Any middle point completing an AP with two fixed outside points forbids its relevant bit and pins its whole component. At the saturated size the coefficient formula is refined by replacing each pinned factor with 1 or t^{d_i}. Conflicting pins give zero. An ordinary AP using two points of one equality component and a third of another forces an inequality of their bits, so signed union-find further reduces the component count (or gives an inconsistency). Three distinct components retain a NAE constraint. Disjoint triples of *remaining free components*, not merely disjoint original sites, may be charged 3/4 each. This avoids charging the same equality twice.

To lift the bound back to an unfixed outside support, sum the bound over all outside assignments that satisfy their own constraints. This is an upper bound for L(U); it is not an assertion that the actual outside assignments are independent after imposing mixed carries.

## Two-center obstruction on physical support

Take two distinct actual outside centers w₁,w₂. In the potential middle interval [0,h) their nonloop reflection graph is a disjoint union of paths with alternating reflections (degree at most two; a closed alternating circuit would translate by a nonzero multiple of 2(w₂−w₁)). A run of five consecutive present vertices v₀,…,v₄ along such a path makes v₀,v₂,v₄ a nonconstant ordinary AP, by composing the two reflections twice. All five bits are equal, contradiction. Thus no feasible middle support can fully occupy a five-site run. A potential path of length L vertices loses at least floor(L/5) sites, by disjoint five-packs. This is an unconditional **support** obstruction for a prescribed pair of actual centers and a dense middle rail; no assertion is made that every near-extremizer has such a dense rail. It complements the earlier reflection omission tariffs, but the centers here are *outer lift points*, not doubled residues.

An example of the component bound being nontrivial and attainable as a support: h=7, O={1,19,21}, C={1,2,3,5,6}. Equality components {1,2,5,6} and {3} give at most 2 balanced colorings (r₃(7)=4). Exactly one lifts globally, b₃=1 and others0, giving AP-free integers {1,8,9,12,13,19,21,31}. A total of 32 naive assignments contracted to two under equality and balance, then one under the other clauses.

Replay: 2,400 deterministic random charts using h=3,5,7,9, seed19 and unsigned recurrence x←1664525x+1013904223 mod2³². Scan the four outside lanes in order; independently propose points with probability .22, append only if injective and AP-free. Include each middle base independently with probability .7. Compute r₃(h) by exhaustive subsets, enumerate all middle lift bits. Of 2,400 charts, 1,134 have a nonempty equality graph and 121 have an AP inside a component (no feasible coloring); no actual lift count exceeded the coefficient bound, 2,036 were strict. This finite replay is just a check of the analytical bounds.

## Archive dictionary
[Nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) preserves reflected incidences; [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) separates actual physical endpoints from a pooled count; [three-strand Pascal/Baer](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) keeps the middle lane named. The peer's [signed cyclic-triple gluing](https://github.com/eliottcassidy2000/each-problem/commit/25364efd78c721dbe28f901a10a63f501a732964) independently uses parity contraction before residual NAE clauses; this is an exact arithmetic realization of that structural method, not a proof of its global tournament conjecture. The remaining target is to show that actual nearly maximal outside choices cause large components or arithmetic-progression-rich rails, or an asymptotic coefficient loss incompatible with optimal cardinality. Neither signed mean is settled.
