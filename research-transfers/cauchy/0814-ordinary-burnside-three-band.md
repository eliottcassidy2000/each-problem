# Transfer 814 — ordinary Burnside, three exponentially separated symmetry bands

Historical source: opus S90di, b2643b15447707fc984f51151eff6b39d2ad5c3e, especially agents/broadcast/MSG-293-from-opus-2026-03-16-opus-2026-03-16-s90di-maratho.md. Its fast A000568 partition formula needs the odd-part restriction established in transfer 813. Its flip-eigenvalue claim belongs to the separate physical-chain correction in transfer 811; symmetry of raw labeled edge counts does not imply a uniform stationary measure on classes.

## Exact expansion

Write (n)_k for the falling factorial, N=binom(n,2), U_n for the number of tournament isomorphism classes. Then

n! U_n / 2^N =
1 + (n)_3/3 · 2^(-2n+4)
+ (n)_6/18 · 2^(-4n+14) + (n)_5/5 · 2^(-4n+12)
+ (n)_9/162 · 2^(-6n+30)
+ [(n)_8/15 + (n)_7/7] · 2^(-6n+24)
+ O(n^12 2^(-8n)).

All constants implicit in big O are absolute. Terms with too many marked vertices are zero. This is an asymptotic expansion, not a fixed finite formula for U_n.

Proof: by Burnside a permutation with an even cycle cannot fix a tournament (the opposite pair is reversed by its half-turn). Conversely odd cycles never reverse an unordered pair; each pair orbit can be assigned either orientation. For odd partition lambda, c(lambda)=sum (l_i−1)/2 + sum_{i<j} gcd(l_i,l_j). Its class contains n!/z_lambda permutations. Put s=number of moved vertices, r=number of nonsingleton cycles, t=s−r. Then t is even. Across the moved-fixed cut, the orbit deficit is exactly t(n−s). For a moved cycle of length l the internal deficit equals (l−1)^2/2; two distinct moved cycles of lengths a,b have deficit ab−gcd(a,b). Consequently the partitions with t=2,4,6 are precisely 3; 5,3+3; 7,5+3,3+3+3. Substituting yields the seven terms displayed including identity.

Tail: if t≥8 and s≤11, the cross deficit is ≥8(n−11) and the total number of such permutations ≤11 n^11. If s≥12, every pair incident with a moved vertex lies on an orbit of length at least three. Thus D=N−c≥s(2n−s−1)/3. At s=12 this gives 8n−52; for 12≤s≤n/2, the bound increases by at least (n−2)/3 per increment. Since at most n^s permutations move s sites, the sum is bounded by a geometric series with ratio n·2^(-(n−2)/3) for large n. For s>n/2, D≥n²/4−O(n); the bound n!·2^(-n²/4+O(n)) is negligible. This proves the uniform tail.

## Random labeled versus random isomorphism-class rigidity

Let T be a uniformly random labeled tournament. Its mean excess automorphism count is exactly the expansion above minus one. Also

P(Aut(T) nontrivial) = binom(n,3)·2^(-2n+4) + O(n^6·2^(-4n)).

Indeed each named triple supports exactly one cyclic subgroup of order three; its fixed fraction is 2^(-2n+4). Two distinct such subgroups either overlap in two vertices (impossible, since suitable generators multiply to an involution), overlap in one (their product is a five-cycle), or are disjoint (product has type 3,3). A union bound over named pairs gives the second-order error; other automorphisms have t≥4 and their total probability is likewise O(n^6·2^(-4n)). The event probabilities can therefore be sandwiched by first and second Bonferroni sums. For a uniform *unlabeled* class, the nonrigid mass is E[|Aut(T)| 1_nonrigid]/E|Aut(T)|, hence asymptotic to 3 binom(n,3)·2^(-2n+4). The factor three is a genuine orbit-size bias; averaging over labeled boards does not preserve it.

## Replay

Enumerate odd partitions recursively; compute z_lambda, c_lambda, and integer Burnside numerator. Exact checks n=3..40 confirmed the displayed deficits and class multiplicities whenever applicable. At n=9, U_n=191536 and the deficits for 3,5,3+3,7,3+5,3+3+3 are respectively 14,24,22,30,30,24. At n=15, U_n=31021002160355166848. The enumeration is reproducible using only integer gcd, factorials and powers of 2.

Related archive lenses: signed cycle data (084913b4b621ba5503e8d0a9c6871a49559173f9), complement support overlap weight (87533b9f8edbe2255f31a001ef9856b1eb6af4b0), and finite invariant incomparability (MSG-2694 archived July 21). The new ordinary correction complements the converse-twisted first band in transfer 813. Peer Lagrange's joint spectral Gaussian cycle bank (Slack 1798220385.087829) likewise separates disjoint named cycles from intersecting configurations, but the present count concerns permutation symmetries, not dynamics. No unproved open conjecture is claimed.
