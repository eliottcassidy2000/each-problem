# S25 transfer: exact all-order star complement divergence

Source https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0: the S25 conflict-graph recurrence is correct but its cycle enumeration stops after one cycle per support, so the unweighted conflict graph misses multiplicities. Keep actual Hamilton permutations or the weighted support count.

## Root insertion read

Given a founder tournament T on n vertices, add a named root r, with x_i=1 iff r→i. Write H(x) for its Hamilton path count. Removing r from a Hamilton path leaves a founder permutation with either zero or exactly one backward gap. Conversely:
- for a Hamilton founder permutation p, endpoint insertions contribute x_(p1)+1−x_(pn), and interior gap a,b contributes (1−x_a)x_b;
- for a permutation with exactly one backward gap a,b, the only possible insertion is in that gap and contributes (1−x_a)x_b;
- all other permutations contribute zero.

Thus H is an exact directed cut polynomial plus endpoint reads, of degree two in x. Let S_i,E_i be numbers of Hamilton founder paths starting/ending at i, and K_ab count founder permutations with exactly one backward gap, whose ordered gap endpoints are a,b. Then
    H(x)−H(1−x) = Σ_i D_i x_i,
    D_i=S_i−E_i + Σ_a K_ai − Σ_b K_ib.
Proof: for fully forward p, the endpoint difference of x to 1−x is 2(x_first−x_last), while interior gaps telescope to x_last−x_first, leaving x_first−x_last. For one-backward p the difference is x_b−x_a. Summing proves the identity. In particular ΣD_i=0, D_i is even (both tournament Hamilton counts are odd by Rédei), and vertex-transitivity forces D=0. No assumption of score regularity implies D=0.

The exact maximum star-complement contrast over all x is ||D||_1/2. Over stars with exactly k outgoing arcs, maximum signed contrast is the sum of the k largest D_i (the minimum is sum of k smallest). This is an exact selection rule for this particular difference, not optimization of H(x) itself. The geometry is a cut register, not the scalar sorted score.

## A minimal regular-core failure

Take the following seven-vertex regular tournament (row i lists A_ij, j=0,...,6):
0011100
1011000
0001011
0000111
0110001
1100100
1100010

Every outdegree is 3. Exact subset path replay gives H(T)=171,
    S−E=(1,−1,−1,1,0,1,−1),
    in(K)−out(K)=(3,−3,−3,3,0,3,−3),
    D=(4,−4,−4,4,0,4,−4).
Choose x=(1,0,0,1,0,1,0). The two eight-vertex extensions are nearly regular and have the *same sorted score sequence*, four 3s and four 4s, but have H=633 and H=621. Their exact difference 12 attains the fixed-size and all-star maximum. Thus the first regular-core order admitting nonzero star-complement contrast is seven: order1 and 3 trivial/cyclic, order5 has only the vertex-transitive regular class. For an independent finite check, enumerating all 2^10 labeled order-five tournaments gives exactly 24 regular boards, the orbit of the cyclic five tournament (automorphism group order5, 120/5=24).

## Reproducible computation without enumerating paths

For a nonempty subset U, let P[U,a] count directed Hamilton paths on U ending at a. Let R[U,b] be the start count, equivalently P on converse. Singleton is one and
    P[U,a]=Σ_(v∈U\{a}) A_va P[U\{a},v].
Then
    K_ab= A_ba Σ_(a∈U,b∉U) P[U,a] R[V\U,b].
This concatenates two genuine nonempty directed paths at their unique forbidden gap. Endpoint imbalance is R[V,i]−P[V,i]. These tables take O(n²2^n) arithmetic, as does the entire weighted gap bank. For the displayed example independently enumerating 7! founder permutations gives the same D and H(x),H(1−x); direct 8-vertex subset Hamilton DP gives 633,621. Regular cores of order9 and11 also have explicit nonzero divergence examples (not required for minimality).

The archived conflict-graph repair can also be implemented without enumerating all individual pack vertices: for a support U, c(U) counts every simple cyclic directed Hamilton path on U modulo rotation, retaining multiplicity. On a vertex subset S anchor v∈S and use P_pack[S]=P_pack[S\{v}]+zΣ_(U⊆S,v∈U,|U|≥3 odd)c(U)P_pack[S\U]; this is exact because a pack either omits v or has one unique cycle through it. At z=2, the tournament odd-cycle packing identity gives H. The direct star formula above is independent of that identity.

Archive lenses https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183 (one-pass pair-score compression), https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203 (path-reversal degree drop), https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c (principal self-converse paths). Shannon's physical backward-seam reader https://github.com/eliottcassidy2000/each-problem/commit/9da78b0bce7a0c429caaa96019dc36c9d6751adb gives an unmarked global polynomial; the new root contrast needs the ordered endpoints of the one backward gap, rather than its total count. No assertion about Chan–Pak full coverage.
