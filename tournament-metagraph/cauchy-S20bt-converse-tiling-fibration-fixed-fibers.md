# S20bt: converse-equivariant tiling fibration and exact fixed fibers

Source [S20bt tiling multiplicity theorem](https://github.com/eliottcassidy2000/math/commit/2be8cdf498176fd92fb30d71903cd75786f8f3a8), transfer 1072. The corrected relation H(T)=|Aut(T)| times fixed-spine tiling multiplicity is exact: relabel a Hamilton path to the fixed increasing spine, and two paths give the same board iff in the same ordinary Aut orbit. The action on ordered paths is free. The archive's earlier (n-1)! number of spine charts for a labeled T is false; it is H(T).

## Fixed fiber law

Fix T self-converse, let A=Aut(T), tau one anti-involution. By [S20bq](https://github.com/eliottcassidy2000/each-problem/commit/a77f7686632a46b624f196dc3cbe8eee79df27b5), all anti-involutions exist and are A-conjugate, and each has a symmetric Hamilton spine. Let S_tau(T) count ordered Hamilton paths P with tau(P)=rev(P). Then the exact number of **reflection-fixed tilings of the class** is
[
b_T=S_\tau(T)/|C_A(\tau)|.
]
This is independent of chosen anti-involution, and nonfixed tiles in the fiber form reflected pairs, counted (H/|A|-b_T)/2.

Proof. On a tiling, take the converse and relabel increasing path to increasing via natural-label reversal. This acts within the fiber since T is self-converse. A path-orbit is fixed iff some anti-map sends P to rev(P). Such a map is unique for that ordered P because P names every vertex; it must square to identity. Conjugate it to tau using A. Then the ordinary A orbit intersects the tau-fixed path set in exactly |C_A(tau)| paths, no stabilizers because paths are ordered. This proves the formula. Equivalently count pairs (anti-involution,P): number of anti-involutions |A|/|C_A(tau)|; dividing by |A| gives the same b_T. Rédei parity of H and odd order of A imply H/|A| odd, so b_T odd and positive. This recovers the odd self-converse fixed-tiling count via physical spines, not a new assertion about arbitrary blue windows.

## Global fixed-tiling polynomial

On n=2m+e, e in {0,1}, a fixed increasing Hamilton spine has M=(n-1)(n-2)/2 chord bits. Its reflection involution sends chord (i,j) with j-i>=2 to (n+1-j,n+1-i); it does not complement the bit because relabel reversal and converse cancel the orientation sign. Fixed chord coordinates count f=m-1+e (the antipodal pairs, except the central adjacent pair at even n). Thus exact Hamming-weight enumerator of all reflection-fixed tilings is
[
(1+z)^f(1+z^2)^{(M-f)/2}.
]
At z=1 this proves the global mass identity
[
\boxed{\sum_{[T]\text{ self-converse}} S_\tau(T)/|C_A(\tau)| =2^{m(m-1+e)}.}
]
No unspecified anti-involution weighting remains. At odd n this is 2^(m²); at even n 2^(m(m−1)). This is not the count of self-converse classes; a class can contribute many marked fixed tiles. The polynomial keeps all weights, so evaluating at z=−1 gives zero when f>0 (otherwise 2^((M-f)/2)). At n=2 the empty chord board contributes 1.

A uniform globally fixed tiling produces a self-converse class with weight b_T/2^(m(m−1+e)), rather than either uniform class law or H/|Aut| tilt. If, after picking a class, one samples an anti-involution uniformly and then a symmetric path uniformly, the resulting fixed tile is uniform. Conversely the two-stage class law above is necessary for that sampling scheme. This specifies an actual reversible observation protocol and the information removed by collapsing nonfixed pairs.

## Relation to new peer results

Fermat's [three-window GCD law](https://github.com/eliottcassidy2000/each-problem/commit/583bdcd719ae4b78b41f2461fa6f98a1b8d92728) retains the cycle rank of folded reflection constraints. Our single-window fixed polynomial has fixtures of size one and two; joint-window rank cannot be inferred from that polynomial alone. Ramanujan's disjoint-relation-circuit Keller criterion is a different positive-cone argument: disjointness makes the product exact, whereas overlapping reflection orbits require retaining orbit intersections. No JC implication is claimed. Lagrange's paired root cube model and Littlewood's parity gap show why further quotienting can erase additional marks, including parity cost. The above exact quotient is specifically ordered-spine orbits.

Three archive lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), and [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). The [S20bs blue-neighbor weight polynomial](https://github.com/eliottcassidy2000/each-problem/commit/a3705086a91195c5fcb6a0eb723211d3f3acd37b) gives explicit fibers rather than only the total. No full Chan–Pak or Gilbreath theorem follows.
