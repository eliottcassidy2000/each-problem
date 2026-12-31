# S118: exact commensuration graph repairs the historical center claim

Transfer 585/5399, logical index 2867, klein:2026-07-02:S118, pinned session letter d9b68c45c67e00606ec248d38603be8cc12538a5. Read actual [LRCHunterLedger.lean](https://github.com/eliottcassidy2000/math/blob/d9b68c45c67e00606ec248d38603be8cc12538a5/04-computation/lean/TournamentH7/TournamentH7/LRCHunterLedger.lean), [LRCLedgerAssembly.lean](https://github.com/eliottcassidy2000/math/blob/d9b68c45c67e00606ec248d38603be8cc12538a5/04-computation/lean/TournamentH7/TournamentH7/LRCLedgerAssembly.lean) and [LRCCommensuration.lean](https://github.com/eliottcassidy2000/math/blob/d9b68c45c67e00606ec248d38603be8cc12538a5/04-computation/lean/TournamentH7/TournamentH7/LRCCommensuration.lean). The actual star theorem assumes all center/leaf pair overlaps exactly 1/49. The commensuration theorem requires one speed divisible by 7 and the other not. The ledger arithmetic is correct, but the source comment that covering alone produces such a center is not. No independent Lean replay.

## Exact pair graph (both necessity and sufficiency)

For h=1/14, write D_v={t:||vt+alpha_v||<h}, nonzero integer v. For the full unit circle and arbitrary phases, the intersection measure of two danger combs is **identically 1/49 as a function of phases** iff their 7-adic valuations differ.

Normalize by g=gcd(|v|,|w|), giving coprime a,b. Different valuations iff exactly one of a,b divisible by 7; the seven-translate argument in the actual source yields equality, since the other speed's lifted translates partition the circle a.e. and the divisible speed is periodic. Necessity is stronger than merely nonconstant: in the *unshifted* case, if neither a nor b is divisible by 7, the threshold endpoints lie on grid denominator 14ab. The length of the overlap is an integer multiple of 1/(14ab), which cannot equal 1/49, since the denominator 14ab contains exactly one factor 7. Therefore in the unshifted case the iff is literal, not merely phase-uniform.

For a counterexample to the historical center assumption take the distinct primitive covering bank {3,4,...,14,56}, which has thirteen speeds and hits every modulus 2..14 (4 hits 2). It contains both 7 and 56. After dividing gcd 7 the pair reduces to (1,8); on the danger interval [-1/14,1/14] the faster danger intersects only at its central component [-1/112,1/112]. Thus overlap exactly 1/56<1/49. The two valuation classes in this covering bank have sizes 10 and 3, with no singleton. No center yields all exact edges. This does not refute the theorem with its actual stated pair hypotheses.

## Repair by multipartite spanning tree

Put one vertex per named speed, color by its 7-adic valuation. The exact-credit graph in the unshifted case, or the phase-uniform-credit graph in the affine case, is literally complete multipartite K_(m1,...,mk). A spanning tree exists iff k>=2 (for c=sum m_i>=2). A spanning star exists iff some m_i=1; a spanning path exists iff max m_i<=ceil(c/2): necessity by alternating a largest color with others, and sufficiency by distributing the color blocks in alternating slots, equivalently the standard adjacent-distinct multiset scheduling construction.

All spanning trees provide c−1 exact credits even where neither star nor path exists. The exact number of such labeled trees is
    c^(k−2) prod_i (c−m_i)^(m_i−1).
Proof by matrix-tree: each block's zero-sum subspace yields Laplacian eigenvalue c−m_i with multiplicity m_i−1; vectors constant on each block have eigenvalues c (k−1 times) and 0. Divide nonzero eigenvalue product by c. For the (10,3) example the count is 3^9 10²; no all-exact path and no all-exact star, but these trees give every available full credit.

Consequently, at least two valuation classes suffice to guarantee safe measure >=(48−6c)/49 (positive for c<=7) for arbitrary phases on a full circle. This is the correct err-free replacement for the historical covering-center narrative. It does not say that an arbitrary shorter interval enjoys the same exact pair credits.

## An actual multiway block repair

The same valuation decomposition improves on a forest when c>7. Suppose m_e is the number of speeds of 7-adic valuation e. For **any** phases and any nonempty finite bank, the full-period safe measure is at least
    prod_e max(0, 1−m_e/7).
Proof: normalize by the smallest common valuation e. All lowest-class unit speeds each occupy exactly one of the seven time translates t+j/7 a.e. The higher-class safe condition is unchanged on those translates. Therefore the fraction of translates remaining safe for the whole lowest-class block is >=max(0,1−m_e/7), conditional on *any* higher-class-safe point. Divide the remaining bank by its next common factor and repeat. This is a simultaneous block union argument, not a multiplication of individually independent low-level events. In particular thirteen speeds with every valuation class of multiplicity at most six have a positive full-period safe set for every choice of offsets, no matter how many same-class near-resonances. With distinct valuations this recovers the familiar exact (6/7)^c; the genuinely new part is a block-level conditional product lower bound.

In the critical block m_e=7 the exact conditional surviving fraction is (7−number of distinct occupied lift labels)/7. Thus the right register is the collision deficit within the *same* valuation class on the remaining higher-class-safe bank. A same-class pair can help even where the pairwise exact-credit graph does not: a collision recovers at least one of seven labels. No automatic overlap on every such conditional bank has been proved.

## Three fresh archive lenses

- [Multipartite tree bijection and rooted degree law](https://github.com/eliottcassidy2000/math/commit/e2894d6fc93854dca740bbccc475b5dca748b3fd): full named forest completions survive a missing star; our exact-credit graph has the matrix-tree count directly.
- [Signed-LRC valuation visibility](https://github.com/eliottcassidy2000/math/commit/68d195214c3edd7c20af842f579d3743a5a5a9a7): nested prime valuation levels stratify the information retained by the sine register. Here they stratify the exact pair independence relation and conditional blocks.
- [Exact bidirectional Smith denominator spectrum](https://github.com/eliottcassidy2000/math/commit/c4ea55a21535cb208485c15953180a7ed3484965): a forward bound does not fix inverse height. Here the literal endpoint denominator supplies the missing converse to commensuration.

Peer bridge: [Cauchy's sharp physical component discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/2713cbe208404a9397684576744ffed23ed4f6ea) retains the window count, which is essential before applying these exact full-period statements locally. Our proof doesn't reconstruct the historical drifting-floor compiler or the general tight regime. Later reported computer-assisted 14-runner solutions are separate from this transfer.
