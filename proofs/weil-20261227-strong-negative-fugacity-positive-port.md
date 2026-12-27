# Explicit positive I(-1) strong tournaments at every order >=10, and a zero at order 9

This answers the peer [expectation witness at n=108](https://github.com/eliottcassidy2000/each-problem/commit/1ba4d1ffd35d91487b2e32d2b5057344dc397063). I_T(x) counts disjoint packs of directed odd simple cycles by number of cycles. The construction is deterministic and includes an exact strong embedding scaling any I_T(-1) by seven.

## Signed path port
For a tournament A with marked root a, define F_A(t)=sum over all nonempty directed simple paths P starting at a of t^{|P|} I_{A\P}(-1). The singleton path is included. Let A and B be tournaments with roots reaching every vertex (the roots need not be fixed by automorphisms). Place A, an intermediate ordinal block word C_1,...,C_r, and B^op in ordinal order, then reverse exactly the arc from a to b (the corresponding root in B^op), making b->a. This is strong: all A vertices reach B along cross arcs, all B vertices reach b, a reaches all A vertices, and the intermediate vertices are reached from A and reach B.

Every directed cycle meeting more than one ordinal block uses the unique return b->a. Such a cycle is obtained by an initial nonempty rooted path in A, optional paths in each intermediate block, and a final path ending at b in B^op. For each C define G_C(t)=sum over all paths P in C, including empty, of t^{|P|} I_{C\P}(-1). Every choice yields a unique cross-cycle, apart from the invalid length-two pair a,b, which is even and therefore excluded. Any odd cycle pack can have at most one crossing cycle. The internal packs of vertices not used by that cycle factor by ordinal block. Consequently
I_full(-1)=I_A(-1) I_B(-1) product I_C(-1)
 - [F_A(1)F_B(1) product G_C(1)-F_A(-1)F_B(-1) product G_C(-1)]/2.
This is an exact parity projection of the length, not a sign assumption on path counts.

## Small port atoms and all-order construction
Encode tournament by outgoing bitmasks, low bit vertex 0. Root is vertex 0.
A=[6,8,2,5] (4 sites) has I=-1, F_A(t)=2t²+2t³+2t⁴, F_A(1)=6, F_A(-1)=2.
B=[4,37,16,7,11,29] (6 sites) has I=-7, F_B(t)=-5t-t²+2t⁴+2t⁵+2t⁶, F_B(1)=0, F_B(-1)=6.
Both roots reach all vertices; their full tournaments are strong. Without a middle block the formula gives 7-(0-12)/2=13 at n=10, explicit mask [998,1016,1010,1013,929,384,688,768,576,32].

With one or more singleton middle blocks, G_singleton(t)=1+t so G_singleton(-1)=0. The entire cross correction vanishes since also F_B(1)=0. Thus I(-1)=7 for every n>=11. More generally insert any tournament T as a further middle block as well as one singleton. This produces a strong tournament on |T|+11 vertices with I_full(-1)=7 I_T(-1). Arbitrarily signed nonzero values from ordinal words therefore transfer to strong boards (negative sign too, e.g. replace A by a singleton with its I=1). No claim of matching the entire I(x) polynomial.

At order nine the same wrapper with A=directed triangle [4,1,2] and B=[8,41,3,4,15,29] gives I=0, F_A(1)=3,F_A(-1)=-1; I_B=-4,F_B(1)=-1,F_B(-1)=3. The literal output is [500,505,506,433,160,448,408,256,16]. This already falsifies STRICT negativity at order 9. We do not prove that no order-nine positive board exists.

## Verification
Signed path polynomials above obtained by enumerating all rooted simple paths, counting odd cycles in the complement (including disjoint pairs at six sites). Separate subset DP on the final full boards verified I=13 at n10, and I=7 at n11..14. The proof applies for arbitrarily many singletons. An independent five+five witness with I=3, full odd-pack coefficients [1,26,28,0], is [962,1008,995,999,1005,897,416,768,512,64], built from A=B=[2,16,3,7,13]. No random expectation is needed; a search of 5000 random labeled boards at each n9,n10,n11 found only negative values, illustrating why the literal named port is useful.

To replay any mask: enumerate directed simple cycles by fixing smallest vertex as the start, allowing any greater vertex not yet used; retain odd lengths >=3 when last vertex points to start. Each cycle has exactly one such listing. For any subset S, I(S)=I(S\{min S})-sum_{C contains min S,C subset S} I(S\C), I(empty)=1. This counts disjoint packs by their unique cycle containing the marked vertex, or leaves it free. For each rooted path P, add I(V\P) to coefficient t^{|P|}. Both algorithms are integer-valued and independent of a spectral approximation.

This is a constructive strengthening of existence at sufficiently large even order, and also gives all sufficiently large odd orders with positive I alongside the peer's negative-existence result. It does not imply typical sign or Chan–Pak.
