# Neutral arcs of the physical tournament quotient: permutation-cycle compiler — transfer 1134

Source opus:2026-03-22:S169, math commit 33658dea508c2ab7a20c3866adc949089b7f05ce. Archive extracts finite sequences of diagonal flip weights. Here neutral means that reversing one arc preserves the isomorphism class, not merely Hamilton count or score.

Let ν(T) be the number of neutral physical arcs of T. For permutation σ of n vertices, let c(σ) be its count of unordered-pair orbits. For a permutation with cycle lengths l₁,…,l_t,

    c(σ)=Σ_i floor(l_i/2)+Σ_(i<j) gcd(l_i,l_j).

The first sum is within vertex cycles (circular distances); the second is the orbit count between vertex cycles. Track both endpoints around each pair orbit. It returns swapped iff the orbit consists of opposite pairs of a single even vertex cycle. Thus there is precisely one sign-negative pair orbit per even vertex cycle.

**Exact theorem.** The witness pairs (T,e) satisfying σT=T^e exist iff σ has exactly one even vertex cycle of length 2r, and then exactly r·2^c(σ) such pairs occur. Indeed on each pair orbit the orientation constraints propagate from one initial bit; their product must be positive after accounting for the one physical reversal. Thus the sole negative orbit must include the flipped pair, with r options, and after choosing it one free bit remains per pair orbit.

For fixed (T,e) neutral, the witnessing permutations form a coset of Aut(T). Grouping by isomorphism class, each neutral arc count ν(T) contributes exactly n! witnesses overall. Hence the exact unweighted class sum is

    Σ_[T] ν(T) = Σ_(λ⊢n with exactly one even part 2r) r·2^c(λ)/z_λ,

where z_λ=∏_j j^(m_j)m_j! and repeated parts are retained in c. This is M·tr(P) for the actual weighted flip quotient, M=binom(n,2). The formula is not the labeled total diagonal weight Σ_T ν(T), since class sizes differ.

The resulting integer sequence for n=2,…,10 is 1,2,6,16,60,328,3160,54928,1722992. Independent exhaustive labeled-orbit census at n=3,…,6 gives class sums 2,6,16,60 and respectively labeled neutral counts 12,144,1760,37920. In the transitive tournament precisely the n−1 consecutive arcs are neutral, while in a regular tournament no arc is neutral (the two named scores change).

## Asymptotic labeled neutral fraction and the physical mechanism

A transposition σ=(u v) gives the obvious witness precisely when u and v have identical incidences to all other vertices (a twin pair). Under independent uniform orientations this event has probability 2^(-(n−2)) per unordered pair, and the swapped pair is neutral. There are M choices, and this statistic counts actual named arcs, not multiple witnesses.

Other witnesses are negligible asymptotically. If σ moves k vertices, it fixes at most binom(n−k,2)+k/2 unordered pairs (only two-cycles can fix pairs of moved vertices). Every other pair orbit has length ≥2, so

    M−c(σ) ≥ k(2n−k−2)/4.

All nontransposition σ with exactly one even cycle have k≥4. Their expected contribution to witness count is r·2^(-(M−c(σ))) with r≤n/2. For 4≤k≤n/2 use at most n^k permutations and loss ≥k(3n/8−1/2), a geometric bound O(n^5·2^(-3n/2)). For k>n/2 use loss ≥n(n−2)/8 and at most n! permutations, negligible compared with M·2^(-(n−2)). It follows by counting each non-twin neutral arc at least once among these witnesses that

    E ν(T) = M·2^(-(n−2))·(1+o(1)).

In particular the neutral fraction decays exponentially, and a 1−o(1) share of neutral (T,e) pairs are physical twins. The finite equivalence with twins is false: at n=4 there are 144 labeled neutral pairs but only 96 twin pairs. A witness is the mask b=4 in lexicographic edge order (01,02,03,12,13,23), where bit 1 denotes forward arc; the neutral nontwin arc is (0,2), reversing bit 1. The census found the same witness at orders five and six after transitive padding with later indices.

This separates the unweighted class trace, the size-biased physical neutral fraction, and neutral Hamilton flips. No assertion about Hamilton extrema or unrestricted class-isomorphism reconstruction follows.
