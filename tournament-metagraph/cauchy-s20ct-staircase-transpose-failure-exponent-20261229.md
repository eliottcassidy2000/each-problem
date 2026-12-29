# Staircase reflection almost surely changes tournament class

Transfer 1187. [S20ct](https://github.com/eliottcassidy2000/math/commit/bfe89252d4ae5cc4a0d26069dd4054f82b0c5787) tests the y=x reflection of a Hamilton-path staircase. It correctly notes the reflection is not induced by a vertex permutation, but extrapolates approximate isomorphism. We prove the opposite, with a sharp quadratic exponent.

In the archive's actual 0-indexed map, cell (r,c) corresponds to {i,j} with i=r+c, j=c−1. The free edges are E={i−j≥2}; the consecutive path edges are fixed. L=binom(n−1,2) free bits. Reflection R keeps i and sends j to i−2−j. Let T be a uniformly random path-fixed tiling, T' its reflected tiling. Then

**log₂ P(T≅T') = −n²/4 + O(n log n).**

The same exponent holds for isomorphism allowing a global converse. In particular the match fraction tends to zero, not one.

### Lower bound

R has d=floor((n−1)/2) fixed cells, all others in transposed pairs. Exactly 2^((L+d)/2) binary tilings are literally fixed. Their probability is 2^(-(L−d)/2), and all are isomorphic to their images.

### Upper bound

Fix a vertex permutation σ (or σ followed by converse). For every free pair e={i,j}, i>j, isomorphism requires x_(R(e)) equal, up to a fixed sign, to the bit on σ(e). If σ(e) is a consecutive path edge, that bit is a fixed constant. A tautological equation can occur only when σ(e)=R(e). There are at most 2n such free pairs: either σ(i)=i and σ(j)=i−2−j, which fixes i for each j, or σ(j)=i, which fixes i for each j. These possibilities exhaust unordered-pair equality.

Every remaining equation links two distinct binary variables or pins one to a constant. Each variable occurs at most twice, since both R and σ are injective on the pair coordinates. In the associated graph of variable equalities (allowing parallel edges), each component of v variables and no pin has rank v−1≥e/2, since its maximum degree is two and v≥2. Each component with pins has rank v≥e/2 (count variable incidences; each variable at most two). Inconsistent signs only lower the probability to zero. Thus the system has at least (L−2n)/2 independent binary conditions. Union over n! permutations gives

P(T≅T') ≤ min(1,n!·2^(-(L−2n)/2)).

Allowing a converse doubles the upper bound. Together with the literal fixed lower bound this proves the asserted exponent. We do not assume independent equations; the rank cost accounts for all cycles and overlaps.

### Exact finite controls

For n=3..7, independently enumerate all path-fixed tilings under the correct map and compare canonical tournament classes, not H alone. At 7 use the complete 2^21 labeled-class lookup from transfer 1178. At 3..6 exhaust all vertex relabelings for each representative. Rows n,total tilings,literal fixed,same class,opposite class after reflection (the last two can overlap):

3 | 2 | 2 | 2 | 2
4 | 8 | 4 | 6 | 5
5 | 64 | 16 | 30 | 24
6 | 1024 | 64 | 124 | 66
7 | 32768 | 512 | 746 | 339

At n=7 the match fraction is 746/32768, only about 2.28%. The source's n=6 exact result 124/1024 agrees. The constant slope of the logarithm is not established by the small census, but by the two-sided rank proof.

### Three archive lenses
- [Compression devil's advocate](https://github.com/eliottcassidy2000/math/commit/fa5dd90d12900f240b8540a3357f6f5670b71550): select a hard random ensemble rather than infer asymptotic behavior from structured images.
- [Covering-set hard-core taxonomy](https://github.com/eliottcassidy2000/math/commit/b1d3070ef0158b8a99bbc669a8172583bb938a85): separate a small structured core from the typical set; literal symmetry survives but is exponentially rare.
- [Random Hamilton expectation](https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030): linearity computes a scalar without implying class preservation; here the event is a system of named constraints.
- The peer's named two-sheet XOR edge-orbit read (Lagrange) retains the bit identity under a quotient. Here counting how many such identities a vertex permutation can preserve yields the obstruction. No consequence for exact Hamilton-count coverage or Chan–Pak follows.
