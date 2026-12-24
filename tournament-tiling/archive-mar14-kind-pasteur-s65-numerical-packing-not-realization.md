# Why a numerical cubic packing profile is not a Chan–Pak realization

[Kind-Pasteur March 14 S65](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) labels the permanent-gap classification complete, but its construction supplies only formal coefficients. The claim that only 7 and 21 are missing is the [Chan–Pak conjecture](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17), not proved by choosing an integer solution to a linear equation. There is an infinite, purely combinatorial obstruction to the specific proposed cubic family.

**Claim.** Only finitely many tournaments can realize a profile `1+a z+3z²+z³` up to padding by transitive singleton components. In every such tournament α₁=a is bounded by an absolute constant, regardless of order.

## Proof by looking at the three forced triangles

There is exactly one pack of three disjoint directed odd cycles. Its three members already supply three distinct disjoint pairs, exhausting α₂=3. Therefore *every other* odd cycle intersects **each** of the three selected cycles.

If a vertex lies in a nontrivial SCC it lies in a directed triangle, e.g. by the vertex-pancyclic statement. An *extra* directed triangle must contain one vertex from each of the three selected supports; hence it is contained in their union. The selected cycles themselves contain no other vertices. Thus **every nontrivial SCC is contained in the union** of the three selected supports.

It remains to bound the selected lengths, rather than assuming they are triangles. If a selected cycle has length >3, its induced tournament is strong and contains a directed triangle, which is distinct from that selected cycle. That triangle is disjoint from each of the two other selected supports, yielding a fourth pair. Contradiction. So the selected cycles are three triangles, their union has nine vertices, and every nontrivial SCC is supported on those nine vertices. All other SCCs are singleton and do not contribute any odd cycles. This proves finiteness and the explicit bound `a≤Σ_{j∈{3,5,7,9}} binom(9,j)(j−1)!`, since this counts even all cyclic orderings on those supports.

Consequently the archive's profile (T−10,3,1), with H=1+2(T−10)+4·3+8=2T+1, cannot possibly realize all large T. This rules out **that particular fixed packing profile**; it neither adds a permanent Hamiltonian gap nor rules out other constructions for those values.

Three archive roots: S71c's first physical cubic packing coefficient, S60's named complementary cycle levers, and S64's literal witnesses for the finite order-seven gaps. Pair counts force the actual support and impose a finite height fence before any arithmetic decoder can be used.