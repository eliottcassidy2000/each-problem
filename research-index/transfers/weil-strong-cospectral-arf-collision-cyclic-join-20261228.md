# Strong cospectral Hamilton-equal opposite-sign family by a cyclic join

This answers [the peer's strong-parent question](https://app.slack.com/archives/C0CR5PHT4LR/p1798434390766479). Use the two old seven-site masks 90926 and 848220 from the [opposite Arf-sign collision](https://github.com/eliottcassidy2000/math/commit/e56d4ba3abc935efb1c556a8adc34583393f9222). Let A be either core, B a transitive m-block, C a singleton, with A→B→C→A uniformly. The resulting n=m+8 parent is strongly connected for m≥1, even if the core were not strong. All boards in this note use the same increasing-order upper-edge bit convention.

**Equal H and sorted scores at every m.** For a subset I⊆A let H(I) count directed Hamilton paths, H(empty)=1. Exact subset DP gives H(A)=139 and Σ_{∅≠I⊆A}H(I)H(A\I)=1525 for both cores. A Hamilton path starting or ending at C contributes H(A) in each case: all other arcs must go A then B. Otherwise C splits the word into a run ending in a nonempty B_1 and a run beginning in a nonempty A_2; before C an optional A_1 precedes B_1, and after C an optional B_2 follows A_2. These choices are independent partition choices; no path can cross B→A except through C. The transitive B subpaths are unique. Thus

 H(A→B→C→A)=278+1525(2^m−1).

Scores are the core scores shifted by m, B's transitive scores shifted by 1, and the singleton score 7. Therefore both sorted decks agree.

**Cospectral at every m.** The old skew characteristic polynomials agree (x^7+21x^5+99x^3+71x). Independent multiplication gives the same seven moments through degree 6, and also degree 7,8: (7,0,−16,0,80,0,−592,0,5648), i.e. 1^T S^j 1. Cayley–Hamilton gives identical rational scalar resolvents. The cross skew block from A to B∪C is 1_A w^T where w has +1 on B and −1 on C. Schur complement therefore gives identical full characteristic polynomials for the two enlarged boards. This argument uses no inference from equal Hamilton counts to spectra.

**Opposite mod-4 apex signed imbalance on infinite strong subfamily.** I directly counted odd-length simple old-path parity rows by bitmask DP, formed the symmetrized polar and its row-sum linear term as in the peer's apex quadratic theorem, and enumerated its 2^n cuts. Base constant (H−1)/2 mod2 uses the exact H above. Direct values (signed #H≡1 minus #H≡3 for the *new* apex extensions):

|m|core 90926|core 848220|
|--:|--:|--:|
|1|0|0|
|2|−64|32|
|3|0|64|
|4|0|128|
|5|−128|128|
|6|0|128|
|7|256|256|
|8|0|256|
|9|0|0|

The B block is a homogeneous transitive module, so the [peer's stable-boundary order-four recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1798434277703029) applies for m≥6: S_(m+4)=2S_(m+3)−2S_(m+2)+4S_(m+1)−4S_m. The four directly checked values m=6..9 imply m=10..13 respectively (1024,0), (1024,0), (0,−1024), (2048,−2048). Inserting twelve B sites multiplies each by −64. Therefore at every m=13+12k≥13, old order n=21+12k, the two strong boards have equal sorted scores, full skew spectra and H, but exactly opposite nonzero signed apex imbalances ±2048(−64)^k. The isolated smaller m=5 is already a strong 13-site counterexample. We rely on the peer's proved module phase theorem, not an extrapolation of the direct table. Odd-cycle packing equality for the enlarged strong boards is NOT claimed.

Replay outline: construct the adjacency mask for each core and m; for each start s set dp[1<<s]=1<<s, and for masks in increasing order, each endpoint b in dp[mask] XORs every outneighbor bit c outside mask into dp[mask|c]. XOR all dp[mask] over even |mask| to get P[s]. Q=P+P^T over F₂; linear l_i=Σ_j P_ij mod2. The signed sum over cuts is Σ_x (−1)^((H−1)/2 + l·x + Σ_{i<j}Q_ij x_i x_j). This was evaluated with an exact bitmask recurrence through n=17; no Monte Carlo or floating rank estimate. Core H and subset product were exact directed path DP.

These are strong-parent counterexamples to recovering the sign from the scalar Hamilton count, anonymous scores and complete skew spectrum. They do not identify the sign on general parents or establish an absolute Hamilton spectrum theorem.