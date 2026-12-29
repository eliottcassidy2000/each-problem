# One-exception Hamilton heights miss a positive proportion of odd integers

Let R(X) count distinct positive integers ≤X that occur as Hamilton-path counts of tournaments whose deletion of at most one vertex leaves a transitive tournament. Then

    R(X) ≤ (log 2) X/2 + O(sqrt(X)).

Thus at least 1−log 2 ≈30.685% of odd targets are missed in lower asymptotic proportion. This strengthens the [all-order obstruction at 35](https://github.com/eliottcassidy2000/each-problem/commit/aacf80cd6b14b3e193da63024c5b10f13219f6ad), not the unrestricted Chan–Pak claim. It does not show that a positive proportion of primes is missed.

A tournament in this family has at most one nontrivial strong component; every nontrivial strong component contains a cycle and must contain the deleted vertex. The remaining singleton components do not change H: all cross-component orientations force the ordinal order in a Hamilton path. The nontrivial component has a transitive spine of m sites with binary contact word w beginning with 1 and ending in 0 (there is otherwise a source or sink at a spine endpoint). From the contact count,
     
    H = 2 + #(adjacent 01) + sum_(i<j) w_i(1−w_j)2^(j−i−1),
    2^(m−2)<H≤2^m.
     
The upper bound follows also by choosing the subset before the apex. Let A be the binary fraction .w_1…w_m, and B the binary fraction of the complemented reversed word. The i<j terms of 2^m AB are exactly the weighted sum above; the i=j terms vanish and the remaining terms sum to O(m). Hence H/2^m=AB+O(m2^(−m)). Under uniform internal word bits, the first floor(m/2) bits of A and B are independent with leading ones. Complete these disjoint prefixes with independent tails: A and B are coupled to independent uniform U,V in [1/2,1], up to O(2^(−m/2)). The density of UV is 4 log(4z) on [1/4,1/2], and 4 log(1/z) on [1/2,1]. In particular its CDF F approximates the word CDF uniformly to O(2^(−m/2)).

Reversing and complementing preserves H (it takes converse after reversing the spine order). There are zero fixed words at odd m and 2^(m/2−1) at even m. Therefore the number of distinct heights at level m is bounded by the word count halved, plus O(2^(m/2)), also after imposing a height cutoff. Other collisions can only help. Put X=s·2^M with 1≤s<2. The fully counted levels m≤M plus the two remaining levels give
     
    R(X) ≤ 2^(M−2)[1+F(s/2)+2F(s/4)]+O(sqrt(X)).
     
Here F(s/2)=−3+2s−2s log(s/2) and F(s/4)=1−s+s log s. The bracket is exactly 2s log 2, so the fractional dyadic level creates no oscillation in the bound.

As a finite check, the 2^17 words at m=19 give exactly 52,738 distinct heights, mean 294912.5, and a CDF value 0.38641357421875 at normalized height 1/2, compared with 2 log 2−1. At m=20 there are 105,403 distinct heights and some heights have 12 preimage words, so counting only converse classes is not exact. Replay: start H=2,P=1,w=1; append each word bit b, update H by P if b=0 and 1−w if b=1, then P←2P+b and w←b. Force the final bit to zero.

Compare the [binary-matrix inverse](https://github.com/eliottcassidy2000/math/tree/fa2b75970b49c6d8d8a14498de006e6121cf2810/05-knowledge/results/binary_matrix_hamilton_inverse_36_20261130), the [converse Burnside register](https://github.com/eliottcassidy2000/math/commit/a383a0de313df74cdb9d5bc044357efc34444e73), and the [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md). The next target is an additional collision bound within or across the dyadic levels, or an analogous density test with two exceptional vertices.

## Every fixed odd residue class has the same density obstruction

Fix any odd q and residue a. The number of distinct one-exception heights ≤X in residue a mod q is at most (log 2)X/(2q)+O_q(X^(1−δ_q)) for some δ_q>0. This is the same upper density among odd targets in that class, though the labeled words are asymptotically equidistributed mod q. No growing-q or prime-quotient density follows.

Put Z=H−P and let b be the last bit. The two fair-bit transitions modulo q are (P,Z,b)↦(2P,Z,0) and (2P+1,Z−P−b,1). The uniform law on 2q² states is stationary since each prescribed transition on a fixed previous-bit slice is bijective onto the slice of its new bit. The zero state has a self-loop. To prove irreducibility on the b=0 slice, write A for appending 0. Appending 10 then applying A⁻² gives B:(P,Z)↦(P+1/2,Z−P), and 110 followed by A⁻³ gives D:(P,Z)↦(P+3/4,Z−3P−2). Inverses here can be implemented by positive powers since maps on this finite slice are permutations. B moves P transitively. The commutator of B with ABA⁻¹ translates Z by ±3/4 and leaves P fixed. If 3 divides q, also apply D then B^k for k≡−3/2 mod q; it fixes P and translates Z by 1 mod 3, since k is a multiple of 3 and B³ is the identity mod 3. These two translations span the full Z-coordinate. The b=1 slice is reached from and returns to b=0. This proves exponential mixing for fixed q.

Pin the first and last floor(m/4) bits. The intervening fair bits mix the pair (P,Z) to uniform conditional on their last bit; the fixed suffix preserves pair uniformity irrespective of that last bit. Thus H mod q is exponentially close to uniform conditional on the pinned ends. Those ends give a product approximation to H/2^m of accuracy O(2^(−m/4)+m2^−m); bounded limiting density lets one impose any normalized-height cutoff while retaining exponential error. The word CDF with the congruence imposed is therefore F(t)/q+O_q(η_q^m) for some η_q<1. Apply the same converse orbit bound and dyadic sum with each main term divided by q. Since only O(log X) levels enter and η_q<1, a possibly smaller δ_q absorbs all errors. The 1−log 2 deficit is not explained by a missing odd residue class.
