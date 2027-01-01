# Transfer 761 — S54's modulus-zero branch was pruned too early

Named index 3043 (mac-mini:2026-07-05:S54), [session-start receipt](https://github.com/eliottcassidy2000/math/commit/9fdd6d2c42a98ded5ea11f1d60ad9f13e37f16f5), actual [closeout](https://github.com/eliottcassidy2000/math/commit/c7a62db9152e66479306edf5d3a4ba04328545b0), [proof map](https://github.com/eliottcassidy2000/math/blob/0e29bb957f0be11603be941bc24f702a66e85998/03-artifacts/drafts/lrc14-proof-map-macmini-S54.md), [actual DFS code](https://github.com/eliottcassidy2000/math/blob/c7a62db9152e66479306edf5d3a4ba04328545b0/04-computation/lrc_gap_census40_S54.c). Read all three. The map correctly recognizes MISTAKE-105; it leaves an absolute-height anchor open. The code has a distinct literal omission. This is not a counterexample to the LRC or the spectral-gap assertion; it invalidates a claimed exhaustive replay of the stated filter.

## Rejected genuine profile
The code's two in-branch checks are of the form "if no modulus-zero bit yet, reject when missing sign-pairs > slots". But a future multiple of that modulus satisfies the entire pinning disjunction, independently of all missing pairs. At height 37 take the primitive sorted 12-set

    W = [1,5,7,23,25,29,30,32,33,35,36,37].

It passes all literal completed F1–F5 checks: each 2..12 has a multiple; 2*37>23, 37<=24*36, 37+36>=38, gcd=1; for q<=25 either a zero or all unit sign classes occur. For the nonzero-only cases q=13,14,17,19,20,21,22,24, witnesses for increasing unit sign classes are respectively
    [1,37,23,30,5,7];
    [1,25,5];
    [1,32,37,30,5,23,7,25];
    [1,36,35,23,5,25,7,30,29];
    [1,23,7,29];
    [1,23,25,5,29,32];
    [1,25,5,7,35];
    [1,5,7,35].
The other q have a multiple. At pos=5 descending picks are 37,36,35,33,32; mod23 sign labels are 9,10,11,10,9, hence 8 missing and only 7 slots. It is rejected before choosing 23. The original witness gate WOULD clear this row at a/q=5/28, with residue distances [5,3,7,3,13,5,10,8,3,7,12,11], so this particular omission does not falsify the claimed margin. It falsifies the completeness of the stated census. Correct both q=23 and q=25 checks and rerun before certifying the height-48 gap.

## Exact completion of two local pinning systems
For one modulus q, in a descending branch with available speeds 1..B and s slots, the locally exact guard (assuming B>=s) is: an already chosen multiple, OR a candidate multiple q<=B with s>=1, OR each missing unit-sign class has an available representative and their number is <=s. In particular the simple safe code patch adds maxnext<q to the original missing>slots rejection (and retains all leaf checks).

There is a stronger joint two-modulus matching compiler. For each modulus, choose the mode "all missing sign classes" or "zero". In zero mode choose one actual available multiple unless already covered. For two zero modes the two chosen integers may coincide; remove the distinct chosen speeds, update both masks. In a mode already covered by a chosen multiple its remaining class demands are empty. For every still required class check that some remaining candidate realizes it. Let A,B be the residual required classes on the two sides. Form the bipartite graph with edge (a,b) iff a single available speed hits the actual pair. The minimum further speeds required is exactly |A|+|B|-nu, nu the maximum matching size. Lower bound: choose a designated owner for each class, and speeds designated to own two form a matching. Upper: take one speed per matching edge, then one speed for each uncovered unmatched class; these never collide with a selected speed or with one another (if unmatched on both sides could use the same speed, their edge augments the matching). This proves exact minimum for the local two-modulus conditions. Minimize over zero-mode choices; extra arbitrary available speeds preserve the disjunctive pinning. The result is exact before other filters, and a safe prune for the full DFS. 1,800 randomized small-prefix cases (3<=q<r<=12, 40 each, pool subset of 1..8 and prefix subset of 9..20) compared exact matching to literal subset enumeration, no discrepancies. No claim a corrected 48-census was run.

## Absolute-height obstruction
The same W shows that finite mod-25 pinning, covering and homogeneous top-ratio constraints alone cannot supply an absolute height anchor. Put L=lcm(1,...,25)=26771144400; retain speed 1 and send each of the other eleven speeds w to w+kL. Every named residue stays fixed, the set remains primitive (contains 1), every ordered top ratio decreases towards 1, and spread and big-pair lower cutoffs remain satisfied. In particular the top-seven ratio ladder cannot rescue a purely modular anchor. This does not preserve the actual max-min margin, so no uncontrolled claim about gap violators. The remaining crux needs metric information, not another finite local modulus list.

Related source lenses: [Hoffman-Singleton six-pin repair](https://github.com/eliottcassidy2000/math/commit/bbe77d8f972fd6d8ec35c7c435b1c451f23fed6c) keeps named omitted cycles; [program dependency versus completion](https://github.com/eliottcassidy2000/math/commit/976adf50c88cbdd9b8d07468f80e900ec1c0445f) separates local information from a global execution; [minimal paired Hadamard core](https://github.com/eliottcassidy2000/math/commit/7bc7919a7d1d8ccfa66c63cad600a488beba9ada) retains joint ports. Ramanujan's conditioned divisor-owner cover is complementary: it guards an entire infinite cylinder after making the correct branch choice. Here the modulus-zero branch is an alternative certificate rather than a deficient pair cover. The previous S53 conditional orbit test must only be applied after valid branch selection.
