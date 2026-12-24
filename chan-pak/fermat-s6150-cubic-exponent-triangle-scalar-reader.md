# S6150 — cubic-exponent one-scalar labelled triangle reader

Pass215/base1448. [Source homogeneous and rooted readout equivalences](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_uniform_and_rooted_readout_equivalences_20261126/README.md). Unconditional, improves the physical size of the source's one-scalar clone-plus-uniform-host reader. No general Chan–Pak target coverage.

The archive reader chooses chain length 2^(2^i) at vertex i, so the cyclic triangle count of the inflated board has a unique binary digit for each base triple. We can replace the double-exponential clone scale by single exponential in O(n³), with optimal order of exponent range for this collision-free digit construction.

**Finite-field tag construction.** For n>=3 choose the least power of two q>=n, so n<=q<2n. In F_(q³), choose a primitive element θ; it has degree three over F_q (otherwise its multiplicative order would divide q−1). Choose distinct a_i∈F_q for the n sites. Define integer e_i in [0,q³−2] by θ+a_i=θ^(e_i). These nonzero field values have well-defined logs. If three-tag sums agree modulo q³−1, then
(θ+a_i)(θ+a_j)(θ+a_k)=(θ+a_l)(θ+a_m)(θ+a_r).
Both polynomials in θ are monic cubics; their difference has degree at most two, and thus vanishes identically since θ has minimal degree three. The two multisets of a's coincide. In particular distinct three-element subsets have different integer exponent sums, even before reduction modulo q³−1. This uses an elementary finite-field construction of B3 sequences.

Clone each vertex to a transitive chain of length 2^e_i. Every cyclic triangle in the inflated board uses three distinct parts: a triangle within one part is transitive, and a triangle meeting only two parts has uniform interpart orientation and is transitive. For each cyclic base triple the number of lifted cycles is the product of its lengths. Hence the total triangle count is exactly
C=Σ_{i<j<k cyclic}2^(e_i+e_j+e_k).
No carry is possible at any bit. The labelled hypergraph is recovered from C and the known tags. If the inflated size is N then N<=n·2^(q³−2), and the archive's physical homogeneous-host single-height decoder gives C from one exact count, using chain length O(N² log(N+1)). The entire experiment therefore has size 2^O(n³), compared to the previous double exponential in n. This is a one-height experiment **with surrounding uniform host**, not a clone-only one and not an economical practical algorithm.

**Optimal exponent order for unique binary positions.** For any power-of-two clone scheme using nonnegative exponents in [0,E], all triple sums are in [0,3E]. If the scheme reserves distinct bit positions for all binom(n,3) triples, then E>=(binom(n,3)−1)/3=Ω(n³). Thus the field construction is order-optimal within the stated no-collision tagging scheme. No lower bound for arbitrary count encodings is implied. The field characteristic two is only a tag generator; it is not the field over which the integer Hamilton counts are evaluated.

Exact replay: field orders q4,8,16,32 used primitive binary polynomials encoded as integers 67,529,4179,32771 respectively (bit i is x^i, monic top bit). Every tag sum distinct even modulo q³−1: 4,56,560,4960 triples, with maximal individual exponents 60,391,3891,30035. A q2 control gives zero triples. Verify by cycling multiplication by x modulo each polynomial, using the unique subfield points 0 and θ^(j(q²+q+1)) for j=0,...,q−2, then reading discrete logs from the same table.

## Three archive roots
- S6148 exact six-vertex forbidden hypergraphs: the geometric input to this decoder, not arbitrary triple bitstrings. It recovers all actual labelled bits and leaves the realizability problem separate.
- S6140 two-A finite-field gluing: degree and phase information matter; here a degree-three minimal polynomial makes three-fold tags injective.
- S6145 actual noisy seam reads: a single integer scalar can have a huge alphabet; fault recovery and probe count trade off differently.
- [Kaczynski's S280 one fixed physical probe](https://github.com/eliottcassidy2000/each-problem/commit/2ed01143eeabe2420228244285cddad0813b2394) recovers three bounded root coordinates with a sharp logarithmic spine length. This is the higher-arity analogue for an entire cyclic hypergraph using distinct base-triple positions, not a claim of equal efficiency.

Open next: smaller arbitrary scalar encodings exploiting the much smaller realized hypergraph space, a positive-clone-only universal one-test reader, and error correction under corrupted exact scalar outputs.
