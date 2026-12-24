# KPS S26: exact spine mean and the signed zero switching problem

Pass 350, manifest index 86/raw ordinal 87. [Archived KPS S26](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3) proved anti-evaluation, recorded five-site zeros, and asked about higher-order vanishing. New results: strong zero witnesses at 9,11,13, the exact signed switching congruence lattice, and the entire conditional spine mean, extending the archived bottom-coefficient observation.

## Five-site fact and beyond

Use W_T(r)=Σπ∏(r+A_edge−1/2), Z_T=2^(n−1)W_T(0), and full sign S=2A−(J−I). Reversal gives W_T(−r)=(-1)^(n−1)W_T(r) and W_T(±1/2)=H up to that sign. At n5 W(0)=1−c3+2c5 by the tangent transform. When c3 is even this is odd and cannot vanish. For odd c3, its possible values are 1,3,5:
- c3=1 forces one C3 component and singleton factors (a strong n≥4 component has at least n−2 triangles). Thus c5=0.
- c3=3 forces a strong five-site board: smaller strong components have at most two triangles and two nontrivial components cannot fit. The [minimum-triangle chain chart](https://github.com/eliottcassidy2000/each-problem/commit/8418aadfd3ba7c8cdee8f4aabb49948d21b7c807) has exactly two five-site types, represented by masks 8 and 10 in lexicographic arc order. Both have a single directed five-cycle, verified directly.
- c3=5 forces all scores 2 by the triangle/score identity; the unique regular five-site tournament has two directed five-cycles (mask 76). To see uniqueness, fix a vertex and order its two out- and two in-neighbors by their internal arcs; their degree margins force the unique cross staircase.

In every odd case c5=(c3−1)/2, hence W(0)=0. This completes the archive's finite structural question without relying on random tests.

At n=2^a−1 no zero can occur by the [exact valuation theorem](https://github.com/eliottcassidy2000/each-problem/commit/8da87e24b9f1eec365f7b1d22c1355668b008e52). But there are strong zero witnesses at every other odd rung through 15 following five (9,11,13), so the phenomenon is not confined to order five. The following adjacency rows in order are explicit:

    n=9, H=1719
    011100001
    000011100
    010000010
    011010000
    101001000
    101100100
    101110010
    110111001
    011111100

    n=11, H=30315
    00111001100
    10000111001
    01011011000
    01000001111
    01010101001
    10110001101
    10011101111
    00000000010
    01101001011
    11101100000
    10100001010

    n=13, H=1258473
    0110111011101
    0010110010111
    0000101011100
    1110110100011
    0000011001101
    0010000000010
    0101010010010
    1110111001001
    0001110101010
    0101011000101
    0001011110011
    1010100101000
    0010011010010

Each Z=0 checked independently by exact signed subset DP; positive counts and both forward/reverse reachability from zero checked. A deterministic 5000/1500/300-board exploratory search at 9/11/13 found 326/45/2 zero boards, respectively. These are sample counts, not classification or probability claims. No general non-Mersenne existence theorem.

## Switching turns signed vanishing into one exact quadratic

For odd n, let K_ab be the signed Hamilton path sum from a to b (K_aa=0), so K is symmetric by reversing paths. Let d_v∈{±1} and switch S to DSD. Every path's internal signs square to one: the only surviving gauge factors are those of its two endpoints. Thus

Z_T(D)=d^t K d =2Σ_{a<b}K_ab d_a d_b.

The mean over switches is zero and the variance is exactly 4Σ K_ab² (for n≥3). The quadratic Fourier support is precisely the set of nonzero K_ab. It is important not to replace the endpoint matrix with the total signed count.

Let h_a=Σ_b K_ab. Switching subset X changes Z by −4Σ_{a∈X,b∉X}K_ab. Consequently the gcd of all changes from the unchanged T is exactly

gcd( {4h_a}, {8K_ab:a<b} ).

Indeed a singleton gives −4h_a; the two-singleton mixed difference isolates 8K_ab. Conversely every subset cut is the sum of its h_a's minus twice its internal edge sum. Thus the exact generated residue coset is Z_T(1) plus this gcd lattice, even though individual switches need not fill it. A zero is impossible if this gcd fails to divide the original Z; passing the divisibility test is not sufficient.

For the transitive founder, exhaustive switch enumeration (fix the last sign +1, all others free) at n=3,5,7,9,11,13,15 gives zero counts 0,6,0,0,0,0,0. At n9,11,13 the corresponding gcds 128,512,2048 do divide the original Z, yet no switching zero occurs. The actual zero witnesses above are therefore not in the transitive switching class. This supplies three finite failures of a gcd-only zero test. Total switching bank 21,844 masks; compute K by first-fixed-start subset DP, and evaluate the quadratic. No general transitive-class nonvanishing claimed.

## Exact entire spine-conditioned mean

The archive's total W(0) sum conditioned on a directed Hamilton backbone extends to the *full* polynomial. Fix all n−1 consecutive arcs in a named order to point forward; other arcs independent fair signs. Use Q(r)=Σπ∏(r+S_edge), so W(r)=2^(1−n)Q(2r).

Expand in selected skew edges. Independence kills every term with a selected nonbackbone edge. Remaining components are intervals of the backbone, and if a selected interval has odd edge length its two orientations cancel. For k=2d>0 selected edges, split into c nonempty even runs; their half-lengths are positive compositions of d, in binom(d−1,c−1) ways. Placement with at least one unused edge between runs gives binom(n−2d,c) possibilities. Each run carries two orientations and all runs/singletons can be permuted in (n−2d)! ways. Hence

[r^(n−1−2d)] E Q(r) =
(n−2d)! Σ_{c=1}^d 2^c binom(d−1,c−1)binom(n−2d,c),

with coefficient n! for d=0 and other degrees zero. In particular E Q(0)=2 for odd n and 0 for even n; multiplying by 2^(1−n) and the number of tilings recovers S26's total. The formula counts actual selected intervals, not independent bits.

For an arbitrary deterministic sign word along the backbone, insert the product of its selected edge signs into each even-run term. Therefore the all-forward word maximizes every surviving mean coefficient simultaneously. Equality for the entire polynomial forces all signs equal when n≥3: the two-selected-edge coefficient is (n−2)! times twice the sum of the n−2 consecutive sign products, and its maximum forces every product +1. The reverse constant word also attains equality. At odd n the signed bottom mean is exactly 2 times the product of all fixed edge signs. This extends the archive's unweighted average to signed conditional histories. Exhaustively checked 1099 backbone-fixed boards at n=2..6 and every polynomial coefficient by independent exact path DP.

## Archive and peer links

- [Near-transitive characteristic polynomial](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa): fixed-spine exceptional arcs lead to finite universal polynomials; here the backbone-conditioning count is exact but a different observer.
- [Named switch orbit rank](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): quotient coverage is not an independent-edge cube; the signed switching cube genuinely acts via endpoint products.
- [Path reversal degree-drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203): the fixed even runs cancel by a literal reverse-block involution.
- [Peer's quadratic wedge-response mass](https://github.com/eliottcassidy2000/each-problem/commit/1259398596e2adf4bc239398eb958523af38a596) conditions on a different local contact bank. Both exact means start from physical selected forests before averaging. [Peer Mersenne fifth bit](https://github.com/eliottcassidy2000/math/commit/40d2e8256754b1bde20a239595e6264bea5cc1f0) refines the separate divisibility obstruction.

Next: find structural zero constructions at infinitely many non-Mersenne odd orders, or prove a stronger obstruction on the transitive switching class. The exact gcd is a necessary filter, not a full solution.
