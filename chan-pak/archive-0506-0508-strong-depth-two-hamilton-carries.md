# Transfer 506–508: strong depth-two odd-cycle packs have arbitrarily deep Hamilton carries

Read [manifest entries 506–508](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L508-L510). The three source lenses are [dyadic packing depth](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db), [rounding observers and spectral incompleteness](https://github.com/eliottcassidy2000/math/commit/911b38b027a723149b8d81b229918bf500f65884), and [the finite odd-pack truncation](https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7). We retain their finite mathematical formulas, not the algorithmic speedup estimates or physical analogies. The [Rédei–Berge odd-pack formula](https://arxiv.org/abs/2307.05569) gives exact low bits on truncation; individual packing coefficients are not binary digits.

## An explicit strong family

Start with an n-vertex transitive tournament and reverse one arc spanning m interior vertices, m≥1 and n≥m+2. Every directed cycle uses that arc, and chooses an increasing subset of its m interior vertices. For odd cycle size the subset size t is odd. Thus H(A)=1+2^m, and the pack depth of A is one.

Take the [two-singleton strong suspension](https://github.com/eliottcassidy2000/each-problem/commit/162eeebc8f0da2faca56d75735ffd8e0ac5cfc8b) B, with u→A→v→u. Its Hamilton count is exactly
     
    H(B) = 1 + 2^m + 2^n + 2^(n−m−1)(3^m−1).
     
Indeed H(B)=H(A)+G_A(2), and a pack with one cycle chosen from t interior vertices contributes 2^(n−t) to G_A(2). Sum binom(m,t)2^(n−t) over odd t by taking the difference of (1+1/2)^m and (1−1/2)^m, and add the empty pack's 2^n.

Only one internal cycle and only one cycle through the two new sites can lie in a disjoint pack. Whenever n≥m+2 and n≥4, choose an internal triangle on the reversed arc and one interior vertex, and choose any remaining old vertex for a second triangle with u,v. Thus B is strong and has pack depth exactly two independent of n,m.

## Exact carry separation

If n≥max(4,2m+1), write H(B)−1=2^m+2^(n−m−1)(2^(m+1)+3^m−1); the bracket is even, so v₂(H(B)−1)=m. At depth two, therefore, every positive valuation occurs. At the other extreme, take n=m+2 with m odd and m≥3. The bracket has valuation one, so the second term has valuation two, strictly below m, giving v₂(H(B)−1)=2 even though the internal founder has valuation m. The change in carries is physical and not just a different numerical expansion.

An independent Hamilton subset-DP replay checked the displayed formula for all 45 choices with 3≤n≤11 and 1≤m≤n−2.

This complements the [staged neutral re-entry](https://github.com/eliottcassidy2000/each-problem/commit/ba72224972b5cc0802f98d86795f50b8c7649f2c): an exact modular behavior of a strong module is not a literal prime selector or a renewable reserve. In particular this transfer makes no claim that the resulting H is prime, or that the archive's proposed algorithm computes general H at the stated cost.

Transfer cursor: next index 509.
