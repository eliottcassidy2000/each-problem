# S107: a signed birthday law and the precise cyclic/linear bridge

Source: [S107 actual closing message](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2). The archived birthday claim confuses a pair's incidence probability with the probability of any overlap. The Newton trace coincidences also do not prove nonattainment.

## Exact two-colour overlap law
Fix one permutation of n symbols and draw a second uniformly. S and O count adjacent unordered pairs of the first that occur in the second, in the same and opposite directions respectively. Write a=u−1, b=v−1, w=a+b, z_j=a^j+b^j and (n)_r=n(n−1)...(n−r+1).
Then
[
G_n(u,v)=E[u^S v^O]=1+\sum_{r=1}^{n-1}\sum_{c=1}^r {\binom{n-r}{c}\over(n)_r}
\sum_{\ell_1+\cdots+\ell_c=r;\,\ell_i\ge1}\prod_i z_{\ell_i}.
]
Choose r edges of the first linear path, split into c maximal consecutive runs of ordered lengths ell_i. There are binom(n−r,c) placements (distribute the n−1−r empty positions, one mandatory between runs). For the second path to contain those edges, each run must be a single contiguous block, with either all edges agreeing or all reversed. There are (n−r)! orders of the resulting blocks. Expanding the product of 1 plus the appropriate marked overlap term gives the displayed identity.

Uniformly on every fixed compact complex (u,v) set,
G_n=e^w[1−(w+2ab)/n+P_2/n²]+O(n^-3),
where P_2=w⁴/2+2w³+w²−z_2(w²+3w+1)+z_3+z_2²/2, with no further factor on z_3.

Detailed derivation: c=r term gives w^r/r! times
1−r²/n+r²(r−1)²/(2n²). Sum over r to obtain e^w[1−(w²+w)/n+(w⁴/2+2w³+w²)/n²].
For c=r−1 there is one double run, giving z_2 w^{r−2}/(r−2)! times (1/n−(r−1)²/n²). Summing gives e^w z_2[1/n−(w²+3w+1)/n²].
For c=r−2 the choices are one triple, or two doubles, giving e^w(z_3+z_2²/2)/n². Thus the stated P_2 follows. Remaining defect ≥3 is O(n^-3). For justification, bound the absolute contribution of r fixed by binom(n−1,r)(2M)^r/(n)_r≤(2M)^r/r!, M=max(1,|a|,|b|). The r>n^(1/8) tail is smaller than every inverse power. At r≤n^(1/8), a defect d=r−c contribution is bounded by (4M)^r/r! × (r²/n)^d, using binomial and composition counts and (n)_r≥(n/2)^r. Summing defects ≥3 is bounded by O(n^-3) via the factorial majorant. Taylor expansions of the three retained factors have errors O(poly(r)/n³) against the same majorant. This proves the compact-uniform assertion.

Consequences: (S,O) converges to two independent Poisson(1) variables. The probability of at least one overlap tends to 1−e^-2, not 0; E[S+O]=2(n−1)/n. For two Hamilton-path indicators in the *same* uniform tournament, normalized product expectation conditional on the paths is 2^S 1[O=0]. Therefore the Hamilton count's relative variance is G_n(2,0)−1 = 2/n+O(n^-3), with exact second-order cancellation P_2=0. The archive's observed variance is a signed reweighting/cancellation law, not a rare adjacency event. Prior higher-order variance expansion: [corrected Walsh result](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

Exact replay: enumerate every permutation for n≤8, tabulate (S,O), and compare integer n!G_n to the subset-of-edges formula at u,v∈{−2,0,1,2,3}. All 200 comparisons passed.

## Newton sum interpreted by a physical tournament path
Let T_n be the natural transitive tournament on [n], reversing precisely the edges i→i+1. A Hamilton path's maximal descending runs are disjoint intervals of consecutive integers. Between runs the edge is ascending with jump at least 2, forcing the intervals to be in increasing order (disjoint intervals cannot interleave). Conversely any composition of n with no adjacent singleton parts produces exactly one such path. In particular H_0=H_1=H_2=1, and the generating function is (1−x²)/(1−x−x²−x³): optional singleton at the beginning, then any sequence of parts of size≥2 followed by optional singleton. Hence the order-three recurrence holds from n=3. Equivalently, cut bits with two fixed virtual end cuts cannot contain three consecutive ones.

Let S_n be the Newton trace for x³−x²−x−1, counted also by cyclic binary words of length n without cyclic 111 (trace of the three-state suffix-length automaton). Both H_n and S_n have the same recurrence and S_2=3,S_3=7,S_4=11. Comparing three initial terms gives the exact seam relation S_n=2H_n+H_{n−2} for n≥2. This is a cyclic boundary correction, not an H-realization of S_n. It explains why common roots alone cannot prove the two isolated forbidden Hamilton counts. The archive's numerological observations are compatible with this precise identity but do not imply other forbidden values.

Scope: these are proved finite combinatorial identities and an asymptotic random-tournament law; no unrestricted Chan–Pak or extremal theorem.
