# Oracle S21: the single-gate Hall obstruction is false as a row-only certificate

2026-12-30. Source [Oracle S21](https://github.com/eliottcassidy2000/math/commit/d69f8dfac3933f61c2e93e0f280c1f581b6fd81f) and [HYP-1894](https://github.com/eliottcassidy2000/math/blob/d69f8dfac3933f61c2e93e0f280c1f581b6fd81f/05-knowledge/hypotheses/HYP-1894-lrc-gate-frontier-hall-deficit.md). The archive considered minimum covers of gate endpoints before charging divisor and gcd rows. Here the joint cover is solved directly.

## Exact joint minimum in the original window
For n∈{14,15,16}, fix the mandatory speed n. Allow other distinct speeds v∈{1,...,2n−1}\{n}. Require:
1. every endpoint (nm±1)/n², 0≤m<n, of the gate speed n is strictly protected by another speed;
2. every coarse q=2,...,n divides some speed;
3. the gcd of all selected speeds is one.

The exact minimum is **nine speeds including the gate in all three cases**. The counts of optimal labeled sets are:

| n | non-gate minimum | number of optimal covers | example (add mandatory n) |
|---:|---:|---:|---|
| 14 | 8 | 327 | 1,3,7,9,10,11,13,24 |
| 15 | 8 | 20 | 9,10,12,13,14,16,19,22 |
| 16 | 8 | 88 | 3,8,11,12,14,18,26,30 |

These explicit examples can be padded to n−1 speeds within the window, preserving all three properties. They are NOT counterexamples to Lonely Runner. Other speed endpoints and actual uncovered gaps remain relevant. In particular no nonnegative row weights on just these three families, each speed paying at most one unit, can have total required weight greater than n−1: sum the column capacities over the displayed cover. If the gate is treated as a free prepaid column, the total residual weight is at most eight.

## Exact replay

By reflection it suffices to check the n endpoints with numerators e=nm+1. Use bit rows e with predicate min(ve mod n², n²−ve mod n²)<n. The gate itself supplies no strict protection of its endpoints. Coarse rows q dividing n are prepaid; each remaining q has predicate v mod q=0. Gcd-one is equivalent to at least one chosen v not divisible by p for each prime p|n, because the gate already belongs to the set.

The following complete tiny enumeration has no floating-point arithmetic. Implement in Python or JS with arbitrary-width bit masks:

    for n in (14,15,16):
        V = [v for v in range(1,2*n) if v != n]
        rows = [('E',n*m+1) for m in range(n)]
        rows += [('Q',q) for q in range(2,n+1) if n%q]
        rows += [('P',p) for p in prime_divisors(n)]
        mask(v) = bits of rows whose respective predicate is true
        target = (1<<len(rows))-1
        for k in range(9):
            count[k] = sum(OR(mask(v) for v in C)==target
                           for C in combinations(V,k))

The exhaustive enumeration of all subsets of size ≤8 checked 2,533,987 (n14), 4,791,323 (n15), and 8,656,937 (n16) subsets. Counts at sizes 0..7 are all zero; at size8 they are exactly the table. Independent branching on the uncovered row with fewest available columns (excluding earlier branch choices to avoid duplicates) gives the same counts, with 1,320/3,164/1,243 nodes respectively, even after reducing coarse rows to q>n/2 and omitting n. The latter reduction is exact because any q≤n/2 has a multiple in (n/2,n]. These are computationally certified finite minima with explicit witnesses; failure of the proposed row-only Hall obstruction follows directly from any listed witness and does not depend on the census.

## Consequence for the proof program
A stronger certificate must incorporate **other owners' named endpoints**, or real interval/adjacency restrictions, not just increase dual weights on the same three classes. This is analogous to the distinction between [named pair deck collisions](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) and their missing triple context; [regular completion forbidden cut](https://github.com/eliottcassidy2000/each-problem/commit/dfecbabb6c8f8c68c3caf8d20cd0d28cc2031820) has sufficient cuts, whereas this row register has only necessary constraints; [S20 ladder](https://github.com/eliottcassidy2000/each-problem/commit/8214866650c062c88bb77f80941e9d1ade02069d) shows independent safe intervals coexisting with endpoint structure. The HYP-1894 broader conditional escape clause about positive gaps is not contradicted; only the row-only infeasibility premise is impossible. No general Lonely Runner proof follows.
