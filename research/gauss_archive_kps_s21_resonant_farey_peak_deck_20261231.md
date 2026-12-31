# S21 transfer: every high local maximum on the resonant Farey ladder

Archive: [kind-pasteur 2026-07-06 S21, HYP-4357](https://github.com/eliottcassidy2000/math/commit/bea3f01a30115c6fec581b03d20aa28364eb1154). The Lean file proves only the loose witness for n=12,m≥2; its surrounding session describes the exact ladder and bounded census. The following all-n theorem determines the whole high local-maximum deck, not the general 12-runner spectral gap. No kernel replay claimed.

Let n≥3, m≥2, V={1,…,n−1,nm}, F(t)=min_{v∈V}||vt||. For each reduced j/n, 1≤j<n, put b∈[1,n−1] with bj≡1 mod n and d=n−b. For the left side use B=b and sign −; for the right side B=d and sign +.

**Theorem.** Every local maximum of F strictly above 1/(n+1) is, uniquely on its side of a named j/n, given by an integer k≥0 with
    m > B((n+1)k+1),
    t = j/n ± (kn+1)/(n(nm+B)),
    F(t) = (m−Bk)/(nm+B).
Conversely each such entry is a strict local maximum above that floor.

Proof: In a Farey interval of order n−1 with neighbors a/b,c/d, the core margin is min(bt−a,c−dt). Indeed any candidate p/i of denominator≤n−1 lies outside the open interval. Write its primitive numerator-denominator pair in the integral unimodular basis of the two endpoints. On the left the coefficients have first ≥1 and second ≤0, so it incurs distance at least bt−a (including multiples of the left endpoint); symmetrically on the right. The two endpoints themselves attain the upper bound. The maximum of this tent is 1/(b+d), and b+d≥n. To exceed 1/(n+1), necessarily b+d=n; the mediant is exactly j/n. The Farey neighbor denominators of that mediant at order n−1 obey bj≡1 mod n and d=n−b. Write t=j/n±u on the appropriate side. The core is 1/n−Bu and the killer is ||nm u|| (the integer mj disappears). The latter has increasing legs from u=k/(nm), decreasing legs from u=(k+1/2)/(nm); on a decreasing leg both margins decrease. The unique intersection of the increasing leg and core is
    1/n−Bu=nm u−k.
Solving yields the displayed u and h. The intersection lies inside the Farey side whenever h>0, and on the rising leg because h≤1/n<1/2. The strict floor condition h>1/(n+1) rearranges exactly to m>B((n+1)k+1). At the intersection the left slope is positive and right slope negative (in u), proving both directions.

## Consequences

- The global maximum is uniquely the reflected pair t=m/(nm+1), 1−m/(nm+1), since B=1,k=0 is the unique optimal side type; B=1 occurs at the two end mediants j=1,n−1. This sharpens the archived lower-bound Lean witness. The m=1 AP case is deliberately excluded (its maximum lies exactly at the tested floor).
- Every unit B mod n occurs twice as a side slope, linked by reflection. Hence the number of peaks above the floor is exactly 2 sum_{B unit mod n} max(0,ceil((m−B)/(B(n+1)))). With fixed n, growth is (2m/(n+1)) sum_B 1/B + O_n(1).
- Let B2 be the smallest unit >1. A second-highest distinct peak above the floor occurs iff m>B2, and equals m/(nm+B2). Indeed each k≥1 lies below this level: even the largest candidate (m−1)/(nm+1) is below m/(nm+B2), since B2≤n−1. Below the floor no claim is made.
- For n=12, B∈{1,5,7,11}; the second high level first occurs at m=6, equals m/(12m+5), and the first additional tooth k=1 can occur at m=15 (B=1). Thus the Farey ladder itself carries an onset hierarchy beyond the two global gap endpoints.

Exact replay independently enumerated all pair-sum breakpoints of F for 442 families, n=3…15, m=2…35, deduplicating reduced rational times. At each breakpoint it tested the signs of the active slopes; all 5,900 strict peaks above the floor matched the formula, among 863,994 distinct candidate points.

The genealogy is not a global proof of the arbitrary-family gap. The same named side slope B is a quantitative register, not merely a global clearance statistic: compare the [two-sheet transfer](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f), [gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431), and [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac).
