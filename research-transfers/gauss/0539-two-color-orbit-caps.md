# Transfer 539 — two-color run caps on actual skew difference orbits

Source [Opus S67k](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) develops the Jacobsthal path/circle distinction. Littlewood's [weighted circular run bank](https://github.com/eliottcassidy2000/each-problem/commit/2856cb940a0118b52e9d6ef0f3a6ac9521f44723), Shannon's [odd-parity law](https://github.com/eliottcassidy2000/each-problem/commit/32f3f11b8721cf8e1a40ece82e4f5b5ec388c48a), and Euler's mixed-length extension suggest a genuinely two-color threshold. We recover its exact signed trace and the central reflected seam. This advances the current cue without assuming physical native Collatz parity independence.

Let e be the adjacent-equality word of a paired orbit for a skew set under translation by d, of odd length ℓ. Its law is uniform among odd-weight binary words. For caps A,B≥2, prohibit 1^A and 0^B as cyclic substrings. Constant words are prohibited by convention (equivalently restrict to A,B≤ℓ for a physical distinct-site run). Define U_ℓ as the number of legal marked cyclic words, V_ℓ as their signed sum with weight (−1)^(#ones). Then
\[
P_x(z)=1-\left(\sum_{a=1}^{A-1}(xz)^a\right)\left(\sum_{b=1}^{B-1}z^b\right),
\quad W_\ell(x)=-\ell[z^\ell]\log P_x(z).
\]
Here U=W(1), V=W(−1), and the actual conditioned pass probability is (U−V)/2^ℓ. This is a rational transfer in both variables, with no iid approximation.

Proof: every nonconstant legal cyclic word decomposes into j alternating positive one-runs and zero-runs of allowed lengths. The generating polynomial for one pair of runs is 1−P_x. For each ordered list of j run pairs and marked start among ℓ sites, its word appears j times (each one-run beginning). Therefore its weighted contribution to marked words is ℓ/j times the coefficient of (1−P_x)^j. Sum j≥1 using the formal logarithm. This handles periodic words without treating them as primitive cycles.

At x=−1 the exact numerator reduces:
\[
P_{-1}(z)=\frac{1-(-1)^{A-1}z^{A+1}-z^{B+1}+(-1)^{A-1}z^{A+B}}{1-z^2}.
\]
For odd ℓ the denominator does not contribute to V_ℓ. In particular if A=B then V_ℓ=0 for **every odd ℓ**; parity conditioning costs exactly nothing, even at short resonant lengths. This follows also from complementation, which reverses parity on odd length and preserves the symmetric two-color cap. If A≠B, the first possible signed disparity is at an odd length in {A+1,B+1,A+B} or an additive combination of these three lengths. Hence asymmetric caps retain a genuine arithmetic resonance register; it is not captured by a single Jacobsthal growth root.

Example: A even, B odd, A<B. The first odd resonance at ℓ=A+1 gives V_ℓ=−ℓ, provided ℓ<B+1 and ℓ<A+B, so the conditioned pass fraction exceeds the iid fraction by ℓ/2^ℓ. This contrasts with the exact cancellation when the two caps coincide. Exact replay over every odd ℓ=3,5,…,13 and caps A,B=2,…,ℓ matched the signed numerator formula in 364 cases with 0 discrepancies. One can reproduce without logarithms: if N(z) is its numerator and s_j=−j[z^j]log N, then s_i=−iN_i−Σ_(j=1)^(i−1)N_j s_(i−j).

## Aligned d and 2d windows, and the central orbit

The [pair equation](https://github.com/eliottcassidy2000/each-problem/commit/25324f61f76edc22e232195de8fea3ca2700c90e) says the equality bit for distance 2d at spatial position i is e'_i=1[e_i=e_(i+1)]. Thus jointly forbidding a k-run of ones in e and an r-run of ones in the *aligned spatial d-grid* of e' is exactly the two-color cap A=min(k,r+1), B=r+1. This is not the order of an actual traversal by 2d; that would sample e' at every second position and require a different transfer. The distinction is important for physical orbit claims.

The central orbit has sites 1,…,ℓ−1 along the d-grid, with ℓ=2h+1. Its interior equality word is the palindrome e_1,…,e_(h−1),0,e_(h−1),…,e_1. The central 0 is forced by inversion and the h−1 earlier bits are independent fair bits. The paired-law signed trace must not be applied here. For the same two-color cap along this open equality word, the central pass probability is exactly 2^(−(h−1)) times the number of length-(h−1) free words obeying both linear caps and having terminal zero-run length at most floor((B−2)/2). Indeed a one-run cannot cross the forced zero; the only potentially longer zero-run is the mirrored terminal run through the central zero, of length 2t+1, which must be <B. A zero length free word gives pass when B≥2. The central contribution is an ordinary finite automaton with a terminal state weight, and multiplies independently with the paired-orbit factors.

Under large B, the additional seam loss beyond the free-word linear caps is at most 2^(-floor(B/2)), by the probability of a terminal zero-run violating the condition (if it is too long to fit it is impossible). For symmetric caps A=B→∞ the paired parity correction is identically zero, and the central extra seam loss tends to zero even though it is appreciably larger than the per-position 2^(-B) frequency. This demonstrates why a physical reflected seam and a circular parity condition are two distinct operations.

Three archive lenses: [narrow-class residual cocycle](https://github.com/eliottcassidy2000/math/commit/df6d630050bc590b57ca486aecc80780363bfc2d) keeps a marked parity obstruction; [LyWindow native-decision audit](https://github.com/eliottcassidy2000/math/commit/22b14e486a62c0e49fc22fda056baf0eb888c0ef) suggests separating the finite terminal constraint from asymptotic windows; [D=S+M degeneracy](https://github.com/eliottcassidy2000/math/commit/c27d027afc55e947201c5ef90c16dd09fd674b74) distinguishes orbit multiplicity from orbit count. Shannon's [mixed odd-orbit cap](https://github.com/eliottcassidy2000/each-problem/commit/32f3f11b8721cf8e1a40ece82e4f5b5ec388c48a) is an actual paired constraint; here the second cap can cancel its signed error completely or produce a new resonance. No Collatz convergence or fixed-center Rule 30 implication follows.
