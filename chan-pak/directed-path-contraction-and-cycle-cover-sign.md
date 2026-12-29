# S34 directed contraction and the signed cycle-cover permanent gap

**Status:** elementary all-order proof and correction of the archived finite claim. [S34 continuation](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-078-from-kind-pasteur-2026-03-07-kind-pasteur-s34-continued.md) requests proof of the directed deletion-contraction identity and claims per(A)=det(A) at n=3,4,5. The deletion law is exact; the permanent claim needs correction at n=4. No general Chan–Pak proof is claimed.

## Directed Hamilton path contraction

Let D be any finite directed loopless graph (antiparallel arcs are allowed), and e=(u,v). Define D/e by removing u,v, adding new vertex w, and retaining all arcs on the other vertices. An old vertex x enters w iff it entered u; w enters x iff v entered x. This is the tail-IN/head-OUT convention. All Hamilton paths of D not using e are precisely Hamilton paths of D-e. Every path using e contains consecutive u,v, and contracting the two-term consecutive block gives a Hamilton path of D/e, with the proper predecessor and successor conditions. Conversely expand w as u,v and the result is a unique old path using e. Thus H(D)=H(D-e)+H(D/e) for every D. Contraction need not leave a tournament, so the ordinary tournament odd-cycle-pack formula cannot be automatically applied to the contracted graph.

More generally take indeterminate edge weights and the path polynomial sum over all vertex permutations of products of their consecutive directed edge weights. It is multiaffine. The mixed derivative with respect to a set of distinct directed arcs F is zero unless F is a vertex-disjoint union of consistently oriented directed paths (isolated sites allowed). In the nonzero case, contract each entire path into one site, keeping the tail-IN/head-OUT interface. The derivative is precisely the resulting weighted path polynomial, by simultaneous block contraction/expansion. This gives a literal all-order joint switch read and explains why the reverse contraction convention fails. In particular the identity remains true over every commutative coefficient ring.

## Determinant versus permanent: exact sign of the forgotten cycle cover

For a tournament adjacency A, both permanent and determinant sum permutations all of whose directed successor arcs exist. Such a permutation is a disjoint union of directed cycles, each length >=3, covering every vertex. Its permutation sign is the product of negative signs from precisely the even-length cycles, because a k-cycle has sign (-1)^(k-1). Therefore
 per(A)-det(A)=2 * #{directed spanning cycle covers with an odd number of even-length cycles}.
This simple identity is valid at every order. In particular universal equality occurs at n=1,2 (both zero), n=3 and n=5, but fails at n=4: every directed 4-cycle contributes +1 to per and -1 to det. For example the strong tournament with rows [10,4,9,2] in bitmask convention has a unique Hamilton cycle, giving per=1,det=-1. (Rows are out-neighbor masks, vertices 0..3.) More generally:
 - n=6: difference=2 c_6; the other cycle covers have type 3+3.
 - n=7: difference=2 d_34; those covers consist of disjoint directed triangles and directed four-cycles.
 - n=8: difference=2 c_8; the types 3+5 and 4+4 have positive sign.
 - n=9: difference=2 d_36+2 d_45, since 3+3+3 and the single nine-cycle are positive.
Here counts refer to actual labeled cycle covers, not support occurrence.

At every even n>=4 any strongly connected tournament has a directed Hamilton cycle, so per>det by the sign formula and Camion's theorem (no cancellation can reduce the difference). At every odd n>=7, there exists a *strong* counterexample: take strong tournaments on 3 and n−3 vertices, direct every cross arc from the first to the second, then reverse one cross arc. Both shores have directed Hamilton cycles, so their union is a spanning cover with one even cycle. The graph is strong because there remain cross arcs forward and the reversed one supplies a return. Then per>det. This classifies all orders at which equality is universal. For a concrete contrast, the Paley seven tournament has per=det=24, so even at the first odd order of potential failure the actual cycle-cover board matters.

The corpus's ordered odd-cycle-pack counts H and principal specialization see non-spanning odd packs; per−det sees spanning covers with an odd even-cycle count. The latter is a precise missing sign register, not an equality of two invariants. The deletion-contraction identity belongs to the Hamilton-path side, while this cycle-cover sign test is its different determinant/permanent counterpart.
