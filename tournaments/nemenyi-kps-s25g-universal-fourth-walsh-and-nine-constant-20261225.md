# S25g transfer: next two coefficients, with complete proof

[Source](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc). Write W_n(r)=Σ_paths ∏(r+s_e), s_e=±1/2. Let c_j count actual directed simple j-cycles, d33 unordered disjoint triangle pairs, d35 unordered disjoint triangle-pentagon pairs, d333 unordered disjoint triangle triples. For n≥5:

[r^(n-5)] W_n = (n-4)! [ 2c5+4d33 - (binom(n-3,2)+binom(n-3,3))c3 + binom(n,5) + binom(n,3)binom(n-3,3)/8 ].

Proof: use squarefree transform E=2tanh(L/2). [r^(n-5)] is [x_all]E^(n-4), with partitions either one 5-block or two 3-blocks, rest singletons. E3=2c3-1/2 on a triple; E5=2c5-c3+1 on five sites. Each partition occurs (n-4)! times. Sum E5 over all five-cards: 2c5-binom(n-3,2)c3+binom(n,5). Sum E3E3 over unordered disjoint triple pairs: 4d33-binom(n-3,3)c3+binom(n,3)binom(n-3,3)/8. The same argument with one triple gives the archived second coefficient (n-2)![2c3-binom(n,3)/2]. For n7 this gives 12c5+24d33-60c3+231 as claimed, for every board.

At n=9, the entire constant signed sum is
W_9(0)=2c9-c7-2d35-4d333+2c5+4d33-(17/2)c3+31.
Proof: apply tanh Taylor coefficients through L⁹. L term selects a 9-cycle; L³ allows 7+1+1,5+3+1,3+3+3; L⁵ allows 5+1+1+1+1 and 3+3+1+1+1; L⁷ allows 3+six singles; L⁹ all singles. All factors are the respective factorial times 2 per cycle, because named singleton sites are distinct. This establishes the old n9 constant conjecture without regression.

Independent integer replay: use weights 2s=±1. For each subset and endpoint, DP polynomial counts append-new-endpoint multiplying (2r±1), alternatively count degrees before the 2r rescaling and divide coefficient by 2^(n-1-k). Cycle census by rotations with least site first; count disjoint supports with multiplicity. Verified all 1024 named five-site tournaments, 128 deterministic seven-site boards and 35 deterministic nine-site boards. All fourth coefficients and nine-site constants matched. This is exact fixed-degree information, not a proof about asymptotic Walsh tails or Hamilton extrema.