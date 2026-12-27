# Orbitwise half-converse has quadratic edit Lipschitz constant

Let C reverse every arc, and put m=binom(n,2). Give the labeled tournaments the arc-edit Hamming metric. An orbitwise half-converse is a map J such that J²=C and each J(T) is isomorphic either to T or to C(T). It preserves the Hamilton count. The [marked quaternion lift](https://github.com/eliottcassidy2000/each-problem/commit/f8e0b62c16f2dd7158cba6fc3b2d5ae390bc9c4c) belongs to this class.

For all sufficiently large n, every orbitwise half-converse obeys

    Lip(J) ≥ m/2 − n/4 − sqrt(2m ln(4m n!)) − 1
           = (1/2−o(1))m.

Thus its best possible worst-case Lipschitz order is quadratic in n, not just greater than one. The trivial upper bound m suffices for this order statement. The proof does not apply to a map permitted to move between different relabeling/converse classes that happen to have the same Hamilton count.

## A dense, invariant giant component

Let q(T)=min over vertex permutations π of d(T,πC(T)). For a uniform random T and a fixed π, an edge not setwise fixed by π contributes mean 1/2 to the distance. If its endpoints are both fixed, it contributes 1; if they are swapped it contributes 0. There are at most n/2 swapped edges. Thus the mean is at least m/2−n/4. Changing any one independent arc changes at most two summands. Bounded differences therefore bounds a lower deviation s by exp(−s²/(2m)). Union over π, with s=sqrt(2m ln(4m n!)), shows that the set B where q is below the displayed threshold without −1 has density at most 1/(4m).

The graph of the remaining boards, with one flip per edge, has a component containing more than half the entire cube. Otherwise every component has at most half the cube and at least its size in edge boundary. This elementary cube expansion follows from the spectral-gap inequality for the indicator of the component: if the cube has N vertices, then |∂A|≥2|A|(1−|A|/N). Summing over good components would bound the good total by m|B|≤N/4, a contradiction. The giant is unique, and the good set is invariant under relabeling and converse, so all of those cube automorphisms preserve the giant.

## The forced sign-change edge

On the giant, q>0 and a sign can be attached unambiguously to J(T): sign 0 if it is a relabeling of T, and 1 if of C(T). Because J is orbitwise, it maps the giant to itself. Composition adds the signs modulo two, so J²=C implies the signs of T and J(T) differ. Along a path between them within the giant there is an adjacent pair U,V with different signs. Their images can be relabeled together so that the image distance is d(U,π C(V)) for some π (exchanging U,V if needed). Since U,V differ by one arc, this is at least q(U)−1. This is the desired Lipschitz lower bound.

## In a fixed-prefix lift the leading constant is almost one

If the relabelings only permute a fixed set of k marked vertices, and n−k≥2, the sign is unambiguous on the whole cube by watching just one entirely unmarked arc. Some edge must change signs by connectedness. The induced tournament on the unmarked sites was changed on at most one edge before the operation and is complemented in exactly one image. Hence Lip(J)≥binom(n−k,2)−1. If the sign is selected solely from the induced marked tournament, the sign-changing edge can be chosen inside the marked sites and the −1 is unnecessary. In particular a fixed four-prefix lift has Lip(J)/m→1. This does not identify the optimal limiting constant for the more general orbitwise class.

Archive lenses: the [original half-negation question](https://github.com/eliottcassidy2000/math/commit/084913b4b621ba5503e8d0a9c6871a49559173f9) becomes a forced sign change; the [metagraph adjacency audit](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) motivates retaining the named adjacent pair instead of just a quotient distance; and the [flip-rank covering audit](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes orbit symmetries from the size of an exceptional set.
