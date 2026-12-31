# S107c: actual Hamilton words, not numerological forbidden counts

Read [S107c's actual anamnesis script and output](https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ff8d5f73b05). Its path reversal observation does not establish Rédei's parity theorem (a directed path's reverse is generally not directed); its grand energy formula was corrected earlier. In place of unverified extrapolation from 7 and 21, here is an exact family of Hamilton values at all orders, including a sharp new restricted nonattainment.

## One apex over a transitive shore
On positions 0,...,m−1 use forward arcs i→j iff i<j. Add apex v, with v→i iff b_i=1 for binary word b. Every Hamilton path is a sorted subset before v followed by the sorted complement after v.
If the apex is first/last, the conditions are b_0=1/b_(m−1)=0 respectively. Otherwise let j be the last vertex before v and i the first after. Require b_j=0,b_i=1. If j<i, all positions are forced and i=j+1, giving one contribution for each 01. If j>i, all positions <i must be before v, all >j after v, and each of the j−i−1 internal positions is free. Thus exactly
H(b)=b_0+(1−b_(m−1))+#01+Σ_(i<j) b_i(1−b_j)2^(j−i−1).

Trim leading zeros and trailing ones: those vertices form ordered singleton SCCs and do not change H. If no 1 precedes 0, the tournament is transitive and H=1. Otherwise the remaining word begins 1 and ends 0, and its apex tournament is strongly connected: every shore vertex is reached from v via the first vertex and reaches v via the last. Write this trimmed shore length m≥2, r=#runs of ones, a=#ones,b=#zeros. Then
H=1+r+Σ_(i<j) b_i(1−b_j)2^(j−i−1).
The nearest pair sum contributes exactly r (each 10). All farther terms are even, proving oddness directly in this family.

## Sharp order and score-constrained extremes
Swap an interior adjacent 01 to 10. The weighted inversion sum grows by 1 plus a positive contribution from each earlier one and each later zero (the corresponding weight doubles); no other pairs change. The run count changes by at most 1 in either direction, so the total grows strictly, since the fixed boundary witnesses are an earlier 1 and a later 0. Sorting the interior therefore gives exact unique fixed-(a,b) maximum 1^a0^b and minimum 1 0^(b−1) 1^(a−1) 0, with repeated descriptions of the same word permitted in degenerate cases.

The upper value is 2^m−2^a−2^b+3, since the weighted sum across a single cut is (2^a−1)(2^b−1) and r=1. If a,b≥2, the lower value is 2^(m−2)+2^(a−1)+2^(b−1)+1: the weighted sum comes from first-to-last, first-to-interior-zero, and interior-one-to-last, and r=2. When min(a,b)=1, the sole word has H=2^(m−1)+1. For m≥5 the overall minimum and maximum both occur at balanced a,b (floor(m/2),ceil(m/2)), with the respective minimizing and maximizing words just described. The case m=4 has the additional one-minority minimizers 1000 and 1110, all three minima being 9. For m=2,3 directly H is 3,5 respectively.

Consequences: for a nontrivial target h, every representing strong core in this family satisfies 2^(m−2)<h, an explicit finite search independent of the original padded size. At m=2,3,4 the possible values are respectively {3},{5},{9,11}. At m=5 the exact set is {15,17,19,23}. At m≥6 the sharp minimum is at least25, increasing with m. Thus this entire unbounded one-apex family excludes 7,13,21 (13 is attained in unrestricted tournaments). It cannot prove that only 7 and21 are absent in the unrestricted class. This extra exclusion is a concrete limit of the one-apex strategy, not a new forbidden Hamilton number.

Exact replay: for all 1022 binary words with 1≤m≤9, compare the formula against subset DP H(S,j)=Σ H(S\{j},i) over i→j and H({j},j)=1. All matched. Strong extrema also scanned through m=15, consistent with the proved formulas. This is a family-specific exact extremal theorem; no general Chan–Pak or global H extrema.
