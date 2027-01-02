# Regular seven-site triangle-reversal transport of the 7-adic Hamilton mark

Transfer 2489, [KPS S31f archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1289-from-kind-pasteur-2026-06-22-kps-s31f-7-is-the-unique-perm.md). The source's “7 is the unique permanent prime gap” extrapolates a finite/non-exhaustive spectrum; the exclusion of 7 and 21 does not prove all other prime Hamilton-path counts occur. See [THM-029](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-029-alpha1-gap.md) and the later [7/21 exclusion](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md). This transfer gives an exact marked dynamics at order 7, not a prime-realization theorem or a link proving Lonely Runner.

## Enumeration and exact quotient

Take a regular labeled tournament on seven vertices, every outdegree 3. Reverse every arc of a uniformly chosen directed triangle. This leaves each named degree unchanged. All such tournaments have exactly fourteen cyclic triples: total triples 35 minus 7*binom(3,2)=21.

Exhaust all 2^21 potential upper-triangle words by a recursive orientation search, dropping a partial word if any current outdegree exceeds 3 or cannot reach 3 with its unused incident edges. Exactly 2640 labeled regular boards survive. Compute H by the exact Hamilton-path subset DP, initialized with one path at every singleton and extended along unused outgoing arcs. The distribution is H=171,175,189 with counts 1680,720,240. For each board reverse each of its fourteen directed triangles and read the exact H of the resulting board from the bank. Every board with a given H has the very same vector of counts to each of the three H classes. In order (171,175,189) the literal transition-count matrix is

    [9  3  2]
    [7  7  0]
    [14 0  0].

The total number of checked marked reversals is 36,960. Example upper-triangle words, lexicographic pairs with LSB-first and bit 1 meaning earlier vertex beats later vertex, are 529976, 17976, 566456 respectively. This quotient is based on an exhaustive finite bank rather than a hypothesized Markov closure.

## Consequences

Normalized transition matrix is the displayed matrix divided by 14. It is exactly reversible with stationary probabilities (7/11,3/11,1/11) by detailed balance of oriented reversal pairs. Its eigenvalues are 1 and (1+sqrt(15))/14, (1-sqrt(15))/14, since the unscaled matrix has trace 16, determinant -196 and eigenvalue 14.

The 7-divisible subset consists exactly of H=175 and H=189 (neither divisible by 49). From nondivisible H=171 there are exactly five of fourteen reversals that enter this subset; thus the first entry time from a nondivisible regular board is geometric with success probability 5/14 and expectation 14/5. The exit behavior is NOT the same at the two 7-divisible classes: all 14 reversals leave H=189 immediately, while seven of fourteen stay within H=175. They have no direct transition to one another. Consequently the two-state projection 7|H / 7 does not divide H is not itself a Markov lump for arbitrary initial boards. It retains the exact entrance probability but the exit clock requires the lost named H class. The expected first positive return to the divisible subset is 12/5 from H=175 and 19/5 from H=189, and 11/4 when initialized from the stationary law conditional on that subset. This last value agrees with Kac's reciprocal stationary mass 4/11.

The quotient describes one explicit finite score-preserving move and one exact divisibility threshold. It does not assert that an arbitrary tournament or larger regular order has a similar lump, or identify 7-adic marks with the existence of prime Hamilton counts. In particular H=7 is still impossible and Chan-Pak remains open in general.

## Reproducible enumeration

Pseudocode:
1. Recursive lex edge orientation with remaining-incidence bounds above; emit every regular mask.
2. For each mask, set dp[1<<v,v]=1; for every nonempty S and terminal v in S, add dp[S,v] to dp[S union {u},u] for each outgoing arc v->u with u outside S. Sum terminals of full S.
3. For each triple i<j<k that is cyclic, XOR its three lex edge bits; look up the resulting regular mask and increment the target H bin.
4. Assert all masks of the same original H give exactly the displayed row. This is integer-only and examines every allowed move.

The first-entry versus return split is the new result, not the earlier finite census of H values.
