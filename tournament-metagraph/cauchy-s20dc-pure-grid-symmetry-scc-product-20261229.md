# Exact factorization of the grid-symmetric fraction over strong components

Transfer 1196. [S20dc](https://github.com/eliottcassidy2000/math/commit/9b614df09b5f65e14ea475bf13a5f9821ec8b5e5) defines pure-blue, mixed, pure-black classes but repeats the coordinate bug of transfer 1195. After correcting the observer, we derive an all-order factorization that explains when a class is pure, not just SC.

Let f(T) be the fraction of path-fixed tilings of an unmerged class that are literally invariant under the index-reversal anti-automorphism. Equivalently f is the fraction of Hamilton paths whose reverse order defines an anti-automorphism of T. Indeed Aut(T) acts freely on Hamilton paths, and the property is invariant, so both fractions are identical.

Suppose T has ordered SCC stack T_1,…,T_l, with all arcs forward between blocks. If T is not self-converse, f(T)=0. Otherwise T_i≅T_(l+1−i)^op for every paired index i, and the middle component, when present, is SC. Write h_i=H(T_i), a_i=|Aut(T_i)|. Then **exactly**

f(T)= (∏_(i≤floor(l/2)) a_i/h_i) · f(T_center),

where the last factor is 1 if no middle component exists.

Proof: every Hamilton path concatenates a Hamilton path in each SCC. Choices are independent across blocks, and path reversal necessarily interchanges opposite SCCs because the condensation is a total order. For a fixed Hamilton path of T_i, exactly a_i distinct reverse paths in the opposite component arise from the anti-isomorphisms between the two components: any one anti-isomorphism can be composed with any automorphism, and two distinct maps give different paths since a path lists every vertex. Of h_i choices on the opposite shore, a_i are therefore compatible. Multiply these separate probabilities, and impose the same property inside the central component if present. Conversely these separate anti-isomorphisms assemble into a global anti-automorphism because all cross-component arcs are uniform. This proves the product without assuming independence of overlapping frames inside a strong component.

**Consequences.** A class is pure-black iff it is NS (Rédei parity guarantees a symmetric path for every SC class). A class is pure-blue iff it is SC, all paired components have h_i=a_i, and the central component, if any, is pure-blue. Thus the open classification reduces to strong pure-blue components and strong path-transitive components; it is not necessary that all relabelings be reversal-symmetric. Every path-transitive strong component is vertex-transitive, since in a strongly connected tournament each vertex starts a Hamilton path by cutting a Hamilton cycle; if Aut acts transitively on all paths, it must act transitively on their first vertices. This supplies a necessary regularity check.

## Corrected finite census
Using the complete class banks and the physically correct reversal orbit enumeration:
n=7: pure-blue 4, mixed 84, pure-black 368 (unmerged classes). The pure-blue stacks (component sizes; path-fixed fiber) are [1,5,1] (fiber 3, mask 602); [1,1,3,1,1] (fiber 1, mask 11); [3,1,3] (fiber 1, mask 175); [1,1,1,1,1,1,1] (fiber 1, mask 0).
n=8: pure-blue 3, mixed 173, pure-black 6704 (unmerged classes). The pure-blue stacks (component sizes; path-fixed fiber) are [1,3,3,1] (fiber 1, mask 150994949); [3,1,1,3] (fiber 1, mask 67108866); [1,1,1,1,1,1,1,1] (fiber 1, mask 0).

In particular at seven the center-5 case is the regular cyclic five-tournament (fiber 3), wrapped in a singleton on either side. At eight no strongly connected class is pure-blue. The all-order product explains why outer paired C3 components can be pure despite their three named Hamilton paths (automorphism group size3). This does not show that C3 and cyclic5 are the only eligible strong centers.

Replay: use the 7-vertex path-fixed tiling census to read total fiber and the genuine reversal-invariant subbank; at eight use H/Aut=full fiber from exact backtracking in transfer 1194 and enumerate the 4096 symmetric tilings by physical edge orbits. Divide per class. Strong component sizes determined by mutual reachability. The archived positive NS pure-blue counts were all coordinate artifacts.

### Three archive lenses
- [Two-witness d=1 ladder](https://github.com/eliottcassidy2000/math/commit/931a321a67bee2b82ac3ea60bacc6d11324e021f): local choices only merge when a literal compatible bridge is retained.
- [Additive free energy and multiplicative cascade](https://github.com/eliottcassidy2000/math/commit/ee46a57e0517e0ebdaa1dc7727d2d8d616512518): this factorization justifies −log f as an additive cost on opposite SCC pairs, without importing unrelated independence assumptions.
- [Core-one crack between arguments](https://github.com/eliottcassidy2000/math/commit/f2f19917f509555df37f53140dedb02b32db64f7): the central strong component is explicitly an unresolved residual, not a reason to extrapolate the outer product.
- The independently proved [common-involution frame theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae3016476eebc6edb74895cab947c4dd01471c9a) asks for one compatible frame avoiding a marked edge; pure-blue instead asks for every frame and has this different product law. No general path-transitivity classification or Hamilton spectrum theorem is asserted.
