# Transfer 666 — all columns and exact mode of the binary/ternary plane-tree triangle

Source [Opus S81](https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef), asks for a formal proof of the t=1 column and all higher columns. Let a tree be rooted and ordered, with every internal vertex having two or three children. n leaves and t ternary vertices force b=n−1−2t binary vertices and N=2n−1−t total vertices.

**Theorem.** The number with those parameters is
T(n,t)=(2n−2−t)!/[n!(n−1−2t)!t!], 0≤t≤floor((n−1)/2).
For n≥2, the unique modal t is floor(n/5), except n≡4 mod5 where floor(n/5) and floor(n/5)+1 tie. The variance for uniform trees is asymptotic to 9n/100, and (t−n/5)/sqrt(n) converges to a centered normal of variance 9/100.

Proof: preorder arities minus one give a Łukasiewicz word of n (−1), b (+1), t (+2) with sum −1. Of its N cyclic rotations precisely one has nonnegative proper prefix sums (start after the first occurrence of the global minimum of prefix sums, taking the end as wraparound). The total sum −1 excludes nontrivial periodicity. Such words decode uniquely by the open-child-slot stack, giving the multinomial divided by N. At t=1 the formula equals binom(2n−3,n−3) as requested.

Adjacent ratio R(t)=T(n,t+1)/T(n,t)=(n−1−2t)(n−2−2t)/[(t+1)(2n−2−t)]. Its numerator minus denominator factors exactly as (n−1−t)(n−4−5t). Hence one has the exact mode above, not just its limiting proportion. The ratio is strictly decreasing wherever both entries are positive: numerator decreases and denominator increases in the permitted range. In particular the coefficients are strictly log-concave at interior indices.

Write x=t−n/5. Uniformly for |x|≤n^(1/2+epsilon), epsilon<1/6, expansion of the log-ratio gives
log R(t)=−100x/(9n)+O(1/n+x²/n²).
Summing from the modal index gives T(n,t)/T(n,mode)=exp(−50 x²/(9n)+o(1)) uniformly in that window. The omitted tails are negligible: at each edge of that window the ratio is bounded away from 1 by a constant times n^(−1/2+epsilon), with the same monotone bound farther out. At the edge the relative coefficient is exp(−c n^(2epsilon)); geometric tails and their second moments are exponentially small relative to the central sum. A Riemann sum proves both the normal limit and the stated variance. The first moment is n/5+o(sqrt n).

The fivefold mode is a count of genuine ternary vertices, separate from the archive's 1/3 limiting probability of a ternary *root*. At n=4 the five binary-only and five one-ternary trees constitute the exact modal tie and the ten Petersen labels. This is a partition by internal degree, not a canonical Petersen adjacency or a Hamilton count theorem.

Peer bridge: [Euler's optimal Kneser triple-core result](https://app.slack.com/archives/C0CR5PHT4LR/p1798197471751929) and [Shannon's regular-language height warning](https://github.com/eliottcassidy2000/each-problem/commit/ca4c0589b3c53f1cee921e32d7e10797025d02a6) distinguish a count of addresses from their geometric or arithmetic content. A cyclical word quotient reads the exact arity histogram but does not preserve an arbitrary tree operation.

Archive lenses:
- [Hoffman metagraph bounds](https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a): the spectral mean bound can miss the exact mode.
- [pair-good decoy carriers](https://github.com/eliottcassidy2000/math/commit/e0231951079d85e3283f890323b2ae92b8fa20ba): local marginals may miss the stack legality.
- [tight-locus rigidity](https://github.com/eliottcassidy2000/math/commit/da4d4f3b88155e728d30ea2598c739a26eb6551f): here equality is exactly one congruence class of leaf counts.
