# Transfer 1231 — Correct cycle-index formula and the exact unoriented edge lift

Source: https://github.com/eliottcassidy2000/math/commit/9d3b95a4f04ff384e030926877fa1314b01b5a53 (Opus March 22 S187). The source explicitly records a reversing-orbit bug; a single reversal of canonical endpoint order is not an odd sign around the entire orbit. Replace this test with the following formulas.

For a partition λ of n into odd parts ℓ_1,...,ℓ_r, let μ_j count parts j, zλ=Π_j j^{μ_j} μ_j!, f=μ_1 and

    pλ=Σ_i (ℓ_i−1)/2 + Σ_{i<j} gcd(ℓ_i,ℓ_j).

Then V=Σλ 2^{pλ}/zλ and the total number D of marked physical arc-orbits is

    D=Σλ binom(f,2) 2^{pλ}/zλ.

Indeed the pair orbits within an odd cycle are circular separations 1,...,(ℓ−1)/2; between cycles there are gcd(ℓ_i,ℓ_j) orbits. An even vertex cycle has an antipodal pair returning reversed, hence fixes no tournament. A fixed arc must have both vertices fixed, and contributes exactly one orientation, not one half. Burnside on (T,e) now gives both formulas.

## New unoriented lift

Let W be the number of orbits of physical cube edges (unordered endpoint tournaments), keeping parallel edges and self-loops as edge orbits rather than collapsing them. Let R be the number of isomorphism classes of vertex-marked tournaments of size n−1. Then

    W=(D+R)/2.

Proof. Directed physical cube edges are (T,e); endpoint reversal r:(T,e)→(T^e,e) induces an involution on their S_n-orbits. Its fixed elements are precisely the self-loop orbits with an isomorphism preserving the marked arc. Transfer 1229 proves these are exactly the twin arcs; contraction gives R. All other directed orbits are paired, so the displayed formula follows. In particular W is not the simple edge count E, and a non-twin self-loop is a paired rather than a fixed orbit. This distinction is invisible to the vertex Burnside sum alone. For a second exact evaluation,

    R=Σ_{λ odd partition of n−1} μ_1 2^{pλ}/zλ.

## Asymptotic arc-orbit deficit before collapsing neighbors

Set B=2^M/n!. Then
    MV−D = B [2 binom(n,3)(3n−6)2^{-2(n−2)} + o(n^4 4^{-n})].

Proof. The exact deficit is B Σ_{g∈S_n, all cycles odd} (M−binom(f,2)) 2^{-D(g)} where D(g) denotes pair orbit deficit, not the marked count D. Identity vanishes. A 3-cycle has deficit 2(n−2), f=n−3 and there are 2 binom(n,3) such permutations. All other allowed supports have s≥5. The bound D(g)≥s(2n−s−2)/4 and the same support split from Transfer 1229 make their sum exponentially smaller than n^4 4^{-n}, even after M and n^s factors. The leading correction is from triples of names, whereas the much larger loop deficit is from twin pairs.

## Reproducible cycle-index evaluation
Recursively enumerate nondecreasing odd partitions; evaluate p and z above with integer arithmetic and exact fractions. Evaluate R by the same loop one order lower; assert D+R even. For comparison use the physical orbits of the preceding transfer, not only simple adjacency.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1d1e3f55a1c416805e0bdf16a87a1e3fc0a18d41 — opus-2026-06-01-S547: entropy attack on p-adic tree — succeeds at n=4..7
- https://github.com/eliottcassidy2000/math/commit/e4316b29f4b8c5f0857637277ecbf79ab5edd196 — opus-2026-10-17-S40: HYP-9287 / note - revised conjecture stated without the unsupported twist mechanism (R+ decided by Farey prefix positivity; empirically a rising L-threshold)
- https://github.com/eliottcassidy2000/math/commit/0d63b053eb3f5d25f380b38184760a390f25cda4 — mac-mini-2026-06-22-S51: message_sent=true

Hadamard's latest skew-plane sharp spectral tail and the archived p-adic entropy both separate a leading small-mode sector from a large residual bank. Here the cycle-type layers do so exactly at finite order: the first legal moved support is 3, not 2. The root-preserving twin seam is a distinct geometric layer. These formulas are for the ordinary isomorphism quotient, not the converse-merged quotient.

Exact rows (n,V,D,R,W) for n=3..10:

```
3 2 4 2 3
4 4 16 4 10
5 12 88 12 50
6 56 704 48 376
7 456 8912 296 4604
8 6880 188288 3040 95664
9 191536 6847200 54256 3450728
10 9733056 437069312 1716608 219392960
```
The exact parity D+R even holds through n=20 in this replay.
