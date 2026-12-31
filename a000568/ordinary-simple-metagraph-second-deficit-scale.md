# Second deficit scale for the ordinary simple flip metagraph

Write m=binom(n,2), V=# ordinary tournament classes, E=# simple nonloop edit edges. Assuming [Hardy's two-carrier nonloop-parallel asymptotic](https://app.slack.com/archives/C0CR5PHT4LR/p1798717069385359), the next term beyond the reversible-twin deficit is
```
1 - 2E/(mV) = 2^(-(n-2)) + (7/2 + o(1)) n² 2^(-2n+4).
```
This is an implication from the carrier count, not an independent audit of that count, and applies only to the ordinary quotient (not converse-merged).

Use [Nemenyi's exact edge ledger](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4). Let D be the count of directed edit darts, C=C_(n-2) the reversible ones, L the unoriented loop-orbit count, and P the nonloop parallel excess. Then
```
mV-2E = C + (mV-D) + 2(L-C) + 2P.
```
The colored Burnside formula gives C/(mV)=2^(-(n-2))+o(n²2^(-2n+4)). Indeed the identity produces exactly 2^(-(n-2)) in this ratio of main terms, and nonidentity corrections in both colored and uncolored Burnside sums have relative size O(n³2^(-2n)). The loop inequality gives 0≤2(L-C)≤W-C=O(C_(n-4)); after normalization this is O(n²2^(-3n+6)), below the second scale.

A separate exact Burnside sum is (mV-D)=(1/n!)Σ_g Fix_T(g)(m-Fix_pairs(g)). Only all-odd cycle types can fix a tournament. The identity contributes nothing. A single 3-cycle moves exactly 3(n-2) pairs, and it loses exactly 2n-4 free orientation bits (2 for the triple and 2 per outside site). Thus
```
(mV-D)/(mV) = 2(n-2)² 2^(-2n+4) + o(n²2^(-2n+4)).
```
For the remainder, other types move s≥5 sites. For s≤n/4, cross pairs alone lose at least (2/3)s(n-s)≥sn/2 bits. For s≥n/4, moved pairs have count Ω(n²) and every nontrivial pair orbit has length at least three. The extra edge multiplier is at most m and the number of permutations of support s is at most n^s. These bounds control the sum uniformly.

Finally the stated carrier count is P~9 binom(n,4) 2^(m-2n+4)/n!. Hence 2P/(mV) contributes (3/2+o(1))n²2^(-2n+4). The constants 2 and 3/2 price different failures: stabilizer compression at the source and actual parallel adjacency to the same different class. Treating both as copies of the twin correction loses the second scale.
