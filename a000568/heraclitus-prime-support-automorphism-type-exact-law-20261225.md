# Exact prime-support automorphism types and the independent color-rigidity factor

Extends [Cauchy's Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/88ae5119ba0f1f26321d537ab1cec1d92b05acf9) and [Lagrange's two-triple types](https://app.slack.com/archives/C0CR5PHT4LR/p1798212887429769). Unlike a mean automorphism count, this computes the probability of a specified full named support and exact abstract group type. It concerns uniform labeled tournaments, not Chan–Pak extrema.

Let p be an odd prime, let h be the odd part of p−1, and d|h. Define
  N_d(p)=Σ_{e: d|e|h} μ(e/d) 2^{(p−1)/(2e)}.
Let R_m^(2) be the probability that a uniform m-vertex labeled tournament with independent fair binary vertex colors has no nonidentity color-preserving automorphism.

**Exact theorem.** For n≥p, the probability that the full automorphism group has support a SINGLE p-set S, acts transitively on it, fixes all other vertices pointwise, and is isomorphic in its natural action to C_p⋊C_d, is
 binom(n,p) (p−2)! N_d(p) 2^{−binom(p,2)−(p−1)(n−p)} R_{n−p}^(2).
For a fixed named S omit binom(n,p).

## Internal group count
A transitive permutation group of prime degree is either doubly transitive or contained in AGL(1,p), by Burnside's theorem ([Müller's proof](https://arxiv.org/abs/math/0310200)). The first case cannot preserve the directed arcs of a tournament. Its Sylow p-subgroup is therefore the unique regular translation subgroup. In the coordinate chart of one such subgroup, a tournament is a connection set containing exactly one of each ± pair in F_p^×. The multiplier stabilizer is a subgroup of F_p^× of odd order dividing h (even order would contain −1, reversing every pair). For the unique subgroup of order e|h, its orbits on F_p^× come in disjoint pairs under negation, so the number of connection sets fixed by it is exactly 2^{(p−1)/(2e)}. Divisor Möbius inversion gives N_d(p) with stabilizer exactly d. Each translation subgroup has the same count; the number of such subgroups on the p named sites is (p−1)!/(p−1)=(p−2)!. They do not double-count tournaments because the Sylow subgroup is unique.

## External residue: precise product, not heuristic independence
If G fixes the complement of S pointwise and is transitive on S, every outside vertex has a constant orientation toward S (S is a module). Given that condition the directions to S define independent fair binary colors on the outside vertices, independent of their induced tournament. The module event costs 2^{−(p−1)(n−p)}. Moreover S is strongly connected because its induced tournament is vertex transitive: the ordered strong components could not otherwise be moved transitively.

The subgroup preserving S setwise is exactly the direct product Aut(T[S]) × Aut(colored outside). If the latter factor is trivial, in fact EVERY automorphism preserves S. To see this, any image S' is a strong module of size p. Two distinct strong modules of equal size cannot overlap: for overlapping nonnested modules the nonempty pieces S\S', S∩S', S'\S have a consistent linear direction (or its converse) between them, by applying both module conditions to one vertex from each piece. Thus S or S' would be reducible. If S' is disjoint, it is a transitive strong module entirely outside; its internal p-cycle extends to an outside automorphism, preserving the colors because its relation to the homogeneous module S is uniform over S' by the module conditions. This contradicts colored rigidity. Conversely, the specified full support implies colored rigidity, as any preserving outside permutation extends by identity on S. Thus the colored-rigidity factor is necessary and sufficient. The possible support sets in the stated full-group event are disjoint events (not just disjoint vertex sets): the support of the full group is unique.

No assumption of independence of potential different S events is used. All probabilistic independence is at the raw independent arc/color level conditional on the one named module event.

## First new layer: p=7, and all prime p
For p=7, h=3, N_1=8−2=6, N_3=2. There are precisely 720 internal labeled tournaments with C7 and 240 with C7⋊C3 (order21); ratio 3:1. Consequently exact full-support probabilities are
  P(C7 single support)=720 binom(n,7) 2^{21−6n} R_{n−7}^(2),
  P(C7⋊C3 single support)=240 binom(n,7) 2^{21−6n} R_{n−7}^(2).
These are the single-seven-orbit part of the next symmetry layer; other support types (5+3 and 3+3+3) are not covered by this theorem.
For p=3 it gives the exact all-n single-triple probability binom(n,3) 2^{4−2n} R_{n−3}^(2). The 1/4 probability that three named outside vertices all share a color explains the first two-independent-triples correction in the existing expansion. In general the group type ratios on a fixed prime support are exactly N_d(p)/2^{(p−1)/2}, independent of the outside order. The event probabilities require no asymptotic Burnside-tail estimate.

For p≤31, connection sets fixed by each possible multiplier subgroup were independently enumerated over all 2^{(p−1)/2} orientation choices; compare the size of the stabilizer and the divisor formula. This checks the internal counts without requiring enumeration of all p! permutations. Burnside's theorem supplies the full group classification. No claimed degree-57 Moore-graph obstruction.
