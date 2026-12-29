# March 25 S3 — complete rational seesaw census through nine vertices, and a codec tag collision

Source [S3 close](https://github.com/eliottcassidy2000/math/commit/d93b59394975eb7f1be38de421674bfa3430c59e), [seesaw script](https://github.com/eliottcassidy2000/math/blob/d93b59394975eb7f1be38de421674bfa3430c59e/04-computation/seesaw_large_sample.py), [roundtrip script](https://github.com/eliottcassidy2000/math/blob/d93b59394975eb7f1be38de421674bfa3430c59e/04-computation/tc_roundtrip.py). The source sampled 3000 boards at n=8 and 500 at n=9 using floating SVD. [Gauss's exact conditional-sample correction](https://github.com/eliottcassidy2000/each-problem/commit/fcf1c1b4933d52da12d99fe1a65ec2f1f12ef5f6) correctly separates evidence against independence from a uniform algebraic exclusion. We replace the sample at these orders by an exhaustive, structurally compressed finite proof.

## 1. Proposition (finite, rational, distinct-vertex paths)

For every tournament with at most nine vertices, in the distinct-vertex convention of the archived script, β₁β₃=0 over Q. This is an exact finite computational theorem using the proved [carousel substitution classification](https://github.com/eliottcassidy2000/each-problem/commit/a9b20db4adba39f8610b9ce26f4fbbc616b162d5). It is not the universal seesaw theorem.

We need test only H₁-positive tournaments. First homology agrees with the standard path convention in degree one by the [integral first-homology theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/73c5e3465f278a8da64ab9aadb9b7264a36ae306). The classification says exactly those tournaments are substitutions into odd carousels of order q≥3, with nonempty arbitrary tournament blocks, unique up to rotations of the quotient. Hence at total order n, enumerate all necklaces of q block isomorphism types of sizes summing to n for every odd q≤n. No larger block than n−2 is needed.

For block classes, recursively extend every class of order j−1 with one new vertex and each of its 2^(j−1) orientations. Every j-board has some vertex-deleted card on this list. Canonicalization sorts outdegrees and tries all permutations in each equal-score group, selecting the least upper triangle word. This is a complete orbit invariant: any isomorphism preserves scores, and the sorted degree groups give exactly all possible equal-score labelings. The counts at block orders 1..7 are 1,1,2,4,12,56,456. For a block necklace we retain only the lexicographically smallest cyclic rotation of its token sequence (size, class index). Each token is an exact block isomorphism label. The quotient classification proves completeness and uniqueness of the resulting list. The numbers below also match an independent computation of the Burnside necklace coefficients.

    n       q=3   q=5   q=7   q=9   total
    3         1                      1
    4         1                      1
    5         3     1                4
    6         9     1               10
    7        26     4     1         31
    8       104    14     1        119
    9       664    49     5     1  719

All 885 exact class certificates returned β₃(Q)=0. For n<3 there is no positive H₁, so the conclusion covers those orders too.

## 2. Rank certificate without floating arithmetic

As in [S1's triangle-flip certificate](https://github.com/eliottcassidy2000/each-problem/commit/4ca1ebd40c187491bda931280d828c49a121a88e), let a₃ count distinct allowed three-paths, D₃ and D₄ be the *full* alternating deletions retaining forbidden target rows, Q₄ the forbidden target-row submatrix. Boundaries = im D₄ ∩ allowed A₃, so

    β₃(Q)=a₃−rank_Q D₃−rank_Q D₄+rank_Q Q₄.

The replay computes rank_F1009 D₃,D₄ (integer modular elimination; all arithmetic entries are small) and rank_Q Q₄ by exact BigInt fraction-free column reduction. For the latter, replace a column x by p x−a v when eliminating its nonzero pivot coordinate a against pivot column v having pivot p≠0. Dividing any whole remaining column by its nonzero gcd preserves the rational rank; a nonzero residual yields a new independent column. Thus the computed Q₄ rank is exact. Since modular ranks are lower bounds on rational ranks, the quantity

    U=a₃−rank_F1009 D₃−rank_F1009 D₄+rank_Q Q₄

is a rigorous upper bound on the nonnegative rational Betti number. Every row returned U=0, hence rank_Q H₃=0. Moreover mod1009 the Q₄ rank cannot exceed rank_Q Q₄, so the same bound implies β₃(F1009)=0. We do not infer integral torsion-freeness or all characteristics from this certificate.

The executed [standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/54bdb775158eb61c33715e343a75feba3a04c7e8/research/littlewood-kp-20260325-s3-seesaw-complete-nine-replay.js) enumerates every listed class and reports any failed upper certificate. Independent review additionally enumerated all 6,880 eight-site tournament classes directly, identified 119 H₁-positive classes from raw ranks without using the carousel classification, and verified all 119 rational H₃ upper certificates equal zero.

For larger orders this technique drastically narrows the search but gives no uniform degree bound. The [standard regular-path circle theorem](https://github.com/eliottcassidy2000/each-problem/commit/015c27e01e65e4e0346b57b524b60bfe0f1a2ef3) uses a different chain convention; its homotopies cannot simply be assumed to preserve distinct-vertex paths. A future proof should understand whether deleting repeated-coordinate paths can create H₃ on some arbitrarily large carousel substitution.

## 3. The archived decoder has a structural discriminator failure

S3 explicitly restricts RGB to identity transform, correctly recognizing the [S2 chroma carry loss](https://github.com/eliottcassidy2000/each-problem/commit/e85aee7df3206a8d509c56413ceb9738ffe69097). But the new codec's top-level decoder still uses

    if next_byte & 0x30 == 0x30:  # RGB

A plane selector is one byte bi<<4 | bid, with bi∈{0,...,11}, bid∈{0,1,2,3}. Its 48 valid values include 12 satisfying that RGB test: bi=3,7,11, for every backend. In particular the literal RGB marker 0x30 is also whole-frame grayscale filter-2, zlib-backend metadata. Thus the type test misclassifies every valid grayscale branch record using those tags. The grammar-level result is independent of whether the current optimizing selector happens to choose each of those approaches on its ten tests.

A concrete valid grayscale branch frame can be formed with width=height=1, approach=3/backend=0 and a zlib stored block carrying one zero residual:

    01 00 01 00 30 78 01 01 01 00 FE FF 00 00 01 00 01

The four-byte dimension header is followed by plane metadata 30; the zlib stream has header 78 01, a final uncompressed one-byte block with LEN=1 and NLEN=FFFE, and Adler32 00010001. Under the branch decoder it is the one-pixel zero image, since the missing above row predicts zero. The top-level parser instead enters RGB and reads the first four zlib bytes as an enormous plane length. That record is valid for the branch grammar; we do not claim the best-selection encoder chooses approach3 on this specific one-pixel image.

No extra metadata byte is required for repair. Reserve 0xC0 as the RGB sentinel and test exact equality, since every valid plane selector has high nibble ≤11. If additional corrected color transforms are used, reserve C0..C3 and test the explicit set. Continue verifying plane lengths, expected decompressed sizes and filter indices separately; this tag correction alone is not a full hardened parser. Legacy compatibility requires a version/migration decision, not silently reinterpreting existing streams. The historical ten matching roundtrips and nine zlib-only size wins establish those actual trials, not a universal decoder proof.

Archive connections: [S1 neutral flip](https://github.com/eliottcassidy2000/each-problem/commit/4ca1ebd40c187491bda931280d828c49a121a88e) keeps named boundary ranks; [S2 color carry](https://github.com/eliottcassidy2000/each-problem/commit/e85aee7df3206a8d509c56413ceb9738ffe69097) keeps two distinct numerical lifts; [S333 selector Kraft law](https://github.com/eliottcassidy2000/each-problem/commit/9e4ef8cc43768c4cdd81bd0f8c6b45d603c4c807) keeps actual coding branches. Gauss's classification and conditional sampling result supply the decisive mathematical reduction, credited above. No global seesaw, GLMY higher homology, or general compression claim.

Independent reviewer PASS: direct 6,880-class order-eight enumeration and exact ranks, plus pinned source parser audit. The order-nine completeness follows from the proved carousel classification and the executed full necklace bank; its count is independently checked by Burnside's formula.
