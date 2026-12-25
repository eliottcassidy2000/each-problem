# Transfer 514 — exponential automorphism order can lower Hamilton counts

Source [Opus S60](https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397), asking whether the order-7 correlation between automorphism group size and H is general. It already fails at order9, including vertex-transitive regular boards, and fails along an infinite family with an exponentially growing group-size ratio.

Let L_k be the k-fold lexicographic power of the directed triangle, on n=3^k vertices. Let I_n be the interval (carousel). Both are regular and vertex-transitive. The lexicographic automorphisms act by independent cyclic rotations at every internal node of the ternary decomposition; hence |Aut(L_k)|≥3^((n−1)/2). On I_n the root stabilizer is trivial because both its in- and out-neighborhoods are transitive and must preserve their unique orders; rotations give exactly n automorphisms. At k=2, direct Hamilton subset DP gives H(L_2)=3159, H(I_9)=3267. The lex group has at least81 automorphisms, the interval exactly9. Thus the n=7 correlation is already reversed at the next odd order. The order-7 archive census and smaller regular orders imply this is the first odd order exhibiting a strict inverse correlation. (This is not a statement about irregular boards.)

## Infinite-family proof using the accepted regular determinant asymptotic

Use the established [regular determinant evaluation at t=1](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6), a deduction from Divoux–Wang's Proposition 5.1 and Theorem 1.4. If ±iσ_j are paired skew eigenvalues normalized by n, H/EH=(1+o(1))∏(1+σ_j²)/(1−σ_j²), where EH=n!/2^(n−1). The same source gives the interval limit cosh(1)/cos(1). We use that asymptotic explicitly, not an independent uniform high-Walsh-tail proof.

The sign matrix of L_k is S_3⊗J_(3^(k−1))+I_3⊗S_(k−1). The constant-on-fiber subspace has eigenvalues 0, ±i√3·3^(k−1); the zero-sum internal fibers give three copies of the preceding spectrum. Thus its positive paired normalized squares at level ℓ=0,…,k−1 are 3^(−2ℓ−1), each with multiplicity 3^ℓ. This yields the exact determinant limit

A = ∏_{ℓ≥0} [(1+3^(−2ℓ−1))/(1−3^(−2ℓ−1))]^(3^ℓ).

The log series converges by the geometric tail. The first factor is 2. For u≤1/27, log((1+u)/(1−u))≤2u/(1−u²). Since Σ_{ℓ≥1}3^ℓ·3^(−2ℓ−1)=1/6,

log A≤log 2 +243/728,
A≤2e^(243/728)<37/13<cosh(1)/cos(1).

The first strict rational comparison follows from e^t≤1+t+t²/[2(1−t/3)] for 0<t<1 (k!≥2·3^(k−2)); the last from cosh1>37/24 and cos1<13/24. Therefore H(L_k)<H(I_(3^k)) for all sufficiently large k while |Aut(L_k)|/|Aut(I_(3^k))| grows at least exponentially. No full finite threshold is claimed. The mechanism is concentration of skew spectral mass, not group size alone. This holds even with both boards vertex-transitive. It does not prove a global interval maximum.

## Finite orientation census at n=9

For context, using the already-enumerated 6,880 order-8 classes, 85 are near-regular and each extends uniquely to a regular order-9 board by adding one vertex. Canonicalizing via all root choices and permutations of its two four-element shores gives 15 classes. The number of minimum canonical permutations equals automorphism order. The table is a replay using the archive class bank, not an independent enumeration of all order-8 tournaments. The explicit witness above does not rely on this census.

|canonical root/shore bit mask|aut|H|
|---|---:|---:|
|4810402831|9|3357|
|4676317455|3|3333|
|2732257551|3|3303|
|4550455823|1|3299|
|725250575|1|3297|
|2795140111|1|3281|
|723218703|3|3279|
|2795204879|1|3275|
|589068303|9|3267|
|593261071|1|3255|
|723153935|1|3255|
|4485444111|3|3255|
|658272783|1|3249|
|2732225039|3|3243|
|5559183887|81|3159|

Archive lenses: [proof-methodology by order](https://github.com/eliottcassidy2000/math/commit/5f071a8b0c5e113570c2122c4bde94a93c14c26c) separates a small exact claim from a general one; [Liu–Zhu slab/combinatorial split](https://github.com/eliottcassidy2000/math/commit/1ebc089eac3921a28c77e32c4cbcb57be18afd0b) distinguishes symmetry-rich from count-rich branches; [Eisenstein norm and 1729](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e) keeps the factorization of H separate from symmetry order (numerical echoes do not imply the count theorem). Parmenides' [sharp diamond stratum](https://github.com/eliottcassidy2000/each-problem/commit/d167242e079d82b9de1132c72a989673a569ea01) shows that even near the interval, the same skew spectrum need not determine all physical path information. The determinant limit here distinguishes two asymptotic families, not the exact H inside an equal-spectrum class.
