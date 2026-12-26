# Transfer 545 — S382: ancestral-window debt and bounded-spread seven externals

Source [opus S382 / uniform_level_budget](https://github.com/eliottcassidy2000/math/commit/6267c6973aa4ea9fe1395ce47f38201cd8742573) reports the eleventh kernel-pure Lean theorem (not rebuilt). Its checkpoint correctly notes that the proposed total-residual measure bound is **redundant**: if every residual component has length ≤B then their sum ≤cB automatically. The earlier transfer [544](https://github.com/eliottcassidy2000/each-problem/commit/34e575fef3e7a68babbcefd608b77203650191e0) already closes the full five- and six-speed neighborhoods by actual heavy-window pivoting.

This transfer uses a different, nonredundant measure constraint tracking the *ancestral* component, and gives a broad all-height positive-margin class beyond the seven-comb horizon.

## 1. Corrected nonredundant measure budget

Preserve a named original core-safe interval I of length L even as subsequent chosen combs cut it into many small surviving pieces. Write R for current residual measure inside I, j for the remaining number of combs; every remaining v≥r. Regardless of how R is fragmented, each future comb can cover at most L/7+6/(49v) of the entire original I. Thus a cover requires

    R ≤ j L/7 + (6/49) Σ_i 1/v_i ≤ j L/7+6j/(49r).

This is not a sum of the present component limits: it still uses the ORIGINAL L and has only one remainder budget per remaining comb. If the excess R−jL/7>0, at least one future speed must cover ≥R/j of I, so

    v ≤ 6j/[49(R−jL/7)].

The actual original-window overlap can supply the canonical pair of branch registers from 544: choose the least eligible speed meeting its heavy quota, forbid earlier candidates in the sibling ordering, and recurse on the exact residual. A true completion necessarily contains at least one such speed, even if the selected original component has fragmented into thousands of pieces.

In code we store the three largest original half-circle components. To avoid arbitrary precision sums, use S=Σ floor(2^40·fragment_length) within the selected original interval; S/2^40≤R. Replacing R by a lower bound makes the test weaker, never unsound. With interval length n/d, positive debt integer h=7Sd−j n·2^40 gives v≤6j d·2^40/(7h). Exact C++ signed 128-bit products compare the one-window cumulative-integral quota. Run the usual adaptive local window tests first; if there are no eligible local candidates the state is dead; otherwise the new ancestor debt can independently prune or replace the pivot by a shorter hitting bank. The [peer forest-overlap budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798315465035639) gives a related lower bound on R by retaining selected pair contacts; here R is the exact leftover union rather than just a forest bound. This deals with the precise redundancy in the source rather than merely adding another form of the same component bound.

## 2. Bounded-spread class: all heights, margin strictly above 3/41

**Theorem (exact finite rational atlas + explicit lifting).** Let C be any six-speed subset of A={1,...,13} or B={1,...,11,13,24}. Let E={0=e_0<e_1<...<e_6≤24}, and N≥14 an integer. Every union C ∪ (N+E) has a phase with clearance strictly larger than 3/41, with exactly one exceptional family:
 
    C={2,4,6,8,10,12}, N=14, E={0,2,4,6,8,10,12}.

The exception is 2A, the dilated tight founder, with optimum 1/14, not a new primitive family. The statement is valid even for inadvertent repeated speeds in the specified union. It broadens the [peer consecutive](https://github.com/eliottcassidy2000/each-problem/commit/dc56b72060434dacbd9651d594d90d2321b3e658) and [one-hole](https://app.slack.com/archives/C0CR5PHT4LR/p1798315549997619) classifications to all fixed offset patterns in a substantially wider diameter band, without requiring the gaps to be equal or a single missing site.

### Finite rational witness bank and high-height lift

Use every reduced p/q in (0,1/2], q≤96 (1403 phases). For core C at t=p/q, let m_c=min(pc mod q,q−pc mod q). For the seven offsets sort p e_i mod q and compute the largest circular integer gap G (repeat residues naturally give gaps zero). On the frozen common-phase circle, choose x at the midpoint of a largest gap between the NEGATED offset phases. Then all ||x+e_i t||≥G/(2q). For any N, choose t' with N t'≡x mod 1 and |t'−t|≤1/(2N); this is always possible by choosing the closest point in the translated 1/N grid. Triangle inequality yields

    ||c t'|| ≥ m_c/q − c/(2N),
    ||(N+e_i)t'|| ≥ G/(2q) − e_i/(2N).

For N≥N0=400, sufficient strict integer tests are therefore

    2 N0 (41 m_c − 3q) > 41 c q  for every c∈C,
      N0 (41 G − 6q) > 41 e_6 q.

At each t store the bitset of all cores satisfying the first inequality. For an offset pattern add this bitset iff the second inequality holds; all core bits set means the pattern is certified simultaneously for every N≥400. Every bit set is a literal rational phase witness and one common midpoint lifting, not a probabilistic independence statement. A bitset only compresses independent exact comparisons, no hash or floating-point decision.

### Finite lower-height replay

For N=14,...,399 and every offset pattern, retain phase bitsets exactly when all 7 external speeds satisfy 41 min(p(N+e) mod q, q−p(N+e) mod q)>3q. At each of those phases OR the core masks formed with the same threshold. The all-ones mask certifies every core, separately. Record any remaining missing bit rather than silently approximating its clearance.

**Completed output.** All 134,596 offset patterns (choose six from 1..24), all 3,432 named cores, and all 461,933,472 high-height pattern/core conditions pass at N0=400. The finite replay covers 178,306,320,192 named pattern/core/start cards in 386 starts; one missing bit, on the exact exceptional 2A above. The check also reproduces the same single exception at diameters 12, 16, and 20. A separate Python Fraction implementation constructs and verifies 1,000 actual rational high-height lifted phases (N as large as 10^10) and 1,000 finite witness cards. These are bitset-batched exact conditions, not 178 billion individual slow sweeps. For D24 the output explicitly gives the missing offset list and core.

This does not imply the all-height arbitrary-spread theorem. A bounded-width offset family gives precisely the common-phase chart needed for this finite atlas, while unbounded spread can change that chart. It also does not claim every N outside the test range has a low denominator: the high-height lift may have large denominator depending on N.

## 3. Low-first seven replacement branch

After transfer 544, a hypothetical family other than A,B containing six speeds of one founder and exactly seven additional distinct speeds must add none of the other speeds of that founder. If the six-core is shared between A and B, it cannot add the special speed of the other founder either, by the six-neighborhood theorem. Search first by the smallest added speed r≤18, blocking those forbidden speeds and all new speeds <r. The six remaining additions are then certified through the adaptive quota algorithm and the ancestral-window debt of §1; they are not upper-truncated except by the exact proven pivot bounds. A partial zero-measure cover would be reported as a wildcard and not silently pruned.

Completed both founder banks: A has 8,580 first-speed branches, B 9,372; zero wildcards. The only additional tight families found are 2A and 2B (A bank), and 2A (B bank). Both have gcd 2 and are not new primitive founders. In particular every primitive 13-speed set containing at least six elements of either founder and with smallest added speed ≤18 is loose unless it is A or B. A separate completed single-source mode-3 replay with cap 30 for A gives the same two dilates (28,248 root branches, zero wildcards). The B cap-30 scan is not yet complete. The cap-18 runs visited 18,158,130 states, including 9,489,470 final leaf checks. The ancestral debt actually fired: 975 new pruning events and 1,632,942 smaller pivot selections in A cap-18; 698 and 2,576,314 in B cap-18. This is a demonstrated extra constraint, unlike the redundant total-residual inequality.

No general seven-external census or conclusion for arbitrary large minimum AND spread follows. In particular the separate min-speed cap of transfer 543 is finite but still huge.

## Sources and cross-archive lenses

[Fractional simplicial hierarchy](https://github.com/eliottcassidy2000/math/commit/8391737ca96e0211ef6cb74f803c3c4e3f252ce6) motivates tracking cumulative rather than instantaneous cell measures (its formal prefix identity, not its dimensional claims); [mod-25 non-transversal branch](https://github.com/eliottcassidy2000/math/commit/3c5193ade7cf4c6d44d50e5bc270c204eaef4a35) suggests a residue mask plus an actual clearing phase rather than a defect-only sieve; [Newton-polygon large branch](https://github.com/eliottcassidy2000/math/commit/5e0031fe91bfeb335b274b6d93ff6887e46edb26) is a contrast between a coarse limiting branch and the physical remainder we actually bound by |t'−t| here. No Jacobian or moment conjecture is implied. Abstract-structures, numerology and translations provide the marked-read, independent-number and reversible-witness framing respectively.
