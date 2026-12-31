# Transfers 845–847: the topological flip quotient and its inverted edges

Sources: [S20bz n=7 integration](https://github.com/eliottcassidy2000/math/commit/1c30146188ba6968ab7438022fb8cf2bd9fa2975), [S20c complexity-gradient proposal](https://github.com/eliottcassidy2000/math/commit/9a8fdee6d9b1a19376e7ab5827db9eaed5a47795), [S20ca orbifold viewpoint](https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7). Next manifest entry 848. The archive combines three different quotients and a formal root hierarchy; here they are distinguished. Compare the [curvature-duality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) and the [peer's contiguous strong-component cut](https://github.com/eliottcassidy2000/proven-conjectures/commit/bd632ab7ec6752971ff02e8da315f7feec86031a): keeping a marked path or edge can make a gluing lossless without identifying the coarser objects.

## Exact inverted-edge interpretation and count

Write X for the geometric 1-skeleton of the m-dimensional cube of labeled tournaments, m=binom(n,2), acted on by vertex relabeling. The topological graph X/S_n is not obtained by simply keeping one edge between each pair of distinct orbit vertices. It retains parallel edges and loops and also has half-edges ending at midpoint orbits of inverted edges. An edge is inverted if some group element fixes the underlying physical pair and interchanges the two tournament endpoints of that edge.

**An edge is inverted exactly when its endpoints' flipped vertex pair has identical external neighbors.** To see the necessity, the interchanging relabeling fixes the physical pair as a set and must swap its two vertices, hence it is their transposition times a disjoint permutation ρ. Every even cycle of ρ reverses the endpoints of an antipodal unordered pair on its orbit, so it cannot preserve the tournament induced on the other vertices. Thus ρ has odd order. Raise the interchanging relabeling to the odd power ord(ρ). It still interchanges the edge endpoints and is now just the pair transposition. For that transposition to act by one flip, the two vertices must agree on all outside orientations. Conversely a twin transposition inverts the edge. Contracting the marked twin pair is therefore a bijection, at orbit level, from inverted cube edges to tournaments on n−1 vertices with one marked vertex: duplicate the marked vertex with identical external orientations and attach one directed internal edge, whose orientation does not change the unordered edge orbit.

Let V_n count unmarked tournaments, I_n count inverted edge orbits, and D_n count *dart* orbits (a tournament together with a distinguished edge move). For a permutation ρ on n−2 vertices with only odd cycles, let c(ρ) be the number of its cycles and o(ρ) the number of its orbits on unordered pairs of those n−2 vertices. Then
```
I_n = (1/(n−2)!) Σ_(ρ odd cycles) 2^(o(ρ)+c(ρ)),
D_n = (1/(n−2)!) Σ_(ρ odd cycles) 2^(o(ρ)+2c(ρ)).
```
For I_n the marked vertex is fixed and contributes one binary choice per ρ-cycle. For a dart, the flipped arc's own orientation orders its two endpoints, so pin both endpoints and pin their arc orientation. Each gives one choice per ρ-cycle. Burnside on the remaining n−2 vertices gives the formula. Any even vertex cycle forces an antipodal reversal, contributing zero. For odd vertex cycles of lengths l_i, o(ρ)=Σ(l_i−1)/2+Σ_{i<j}gcd(l_i,l_j).

Each non-inverted orbit has two dart orbits and contributes one full edge. Each inverted orbit has one dart orbit and contributes one new midpoint leaf. Since the connected graph quotient retracts across its pendant half-edges, its cycle rank is
```
β₁(X/S_n) = (D_n−I_n)/2 − V_n +1.
```
At n=7, D=8912 and I=296, hence β₁=3853. The simple flip graph has 4086 edges and 456 vertices, hence β₁=3631. Their difference 222 is the information lost by dropping the genuine loops and collapsing parallel non-inverted edges; the inverted half-edges do not contribute to either cycle rank. These are coarse 1-dimensional topological invariants. The quotient of the **full geometric cube** is contractible by straight-line contraction to its invariant center. The archive's sum of inverse automorphism orders is simply the vertex stabilizer mass V_weighted=2^m/n!, not the Euler characteristic of either coarse quotient.

Exact partition-index evaluation, columns n,V,D,I,β₁:
```
2 1 1 1 0
3 2 4 2 0
4 4 16 4 3
5 12 88 12 27
6 56 704 48 273
7 456 8912 296 3853
8 6880 188288 3040 85745
9 191536 6847200 54256 3204937
```
Compute one term per odd partition of n−2 with weight 1/z_λ, where z_λ=∏ l^m_l m_l!, using the displayed powers of two. V comes from the same signed-orbit Burnside sum at n vertices. The n=7 numbers also match the archive's n=7 distinct-edge census and the [recent twin correction](https://github.com/eliottcassidy2000/each-problem/commit/8ea03f075e36711cf085a395b1d53f4d670ec1e7); that correction is a statement about simple adjacency, not the full graph topology.

## The S20c real root sequence is not a finite fugacity transition

For the k-nacci root ρ_k∈(1,2), the defining sum gives 2−ρ_k=ρ_k^(−k), hence 2−ρ_k∼2^(−k) as k grows. For example, bracket the unique root in (2−2^(1−k),2) for large k by substitution, then (ρ_k/2)^k→1. This is a legitimate accumulation of characteristic roots. The path independence recurrence at a fixed positive fugacity x instead has leading eigenvalue (1+sqrt(1+4x))/2, analytic for x>0. For cycles C_l the same two transfer eigenvalues give I(C_l;x)=λ_+^l+λ_-^l, with |λ_-|<λ_+ for x>0. Thus the one-dimensional limiting pressure is log λ_+, analytic throughout [1,2]. No phase transition of this model at those k-nacci numbers, and no universal “complexity temperature,” follows from the root accumulation.
