# A002854 Eulerian graphs: bounded-cycle two-adic shell

Source [Opus S48](https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f) stores A002854 through n=107. A002854 counts unlabeled all-even-degree graphs, not self-converse tournaments (see [OEIS A002854](https://oeis.org/A002854)). The ordinary tournament calculation has a different odd-partition restriction. Here the Burnside sum runs over **all** partitions, yet a precision-only cutoff still holds after a universal valuation shift.

For n>=1 put b=floor(n/2)−floor(log2 n)−3. Then a(n)/2^b is a 2-adic integer. For k>=1 its residue modulo 2^k is determined by partitions with at most ceil(3+sqrt(2k+1))−1 parts, independently of n.

## Burnside count and proof of truncation

For partition λ with parts l_i, c parts, and o odd parts, the centralizer size z=∏_l l^{m_l}m_l!. A fixed graph assigns one bit to each edge orbit: sum floor(l_i/2)+sum_{i<j} gcd(l_i,l_j) bits. The even-degree constraints on these bits have rank c−1[o>0]. Indeed each even cycle has an independent antipodal bit which toggles its own degree parity; odd-cycle equations have only contributions from pairs of odd cycles (an orbit joining an odd to an even cycle contributes zero at the odd cycle). Those pair columns give the full incidence lattice modulo two of the complete graph on the o odd cycles. Internal non-antipodal orbits contribute even degree. Thus each fixed Eulerian graph count is 2^T, where

    T = sum_i floor(l_i/2) − c + 1[o>0] + sum_{i<j} gcd(l_i,l_j).

This recovers the OEIS formula directly. Let r_i=v2(l_i) and order them decreasingly. Then gcd(l_i,l_j)≥2^min(r_i,r_j)≥1+min(r_i,r_j). Consequently
sum gcd − sum_i r_i ≥ choose(c,2)−max_i r_i,
because the additional pair contributions dominate sum_{j>=2}r_j. Also v2(∏ m_l!) ≤ c−1, and sum floor(l_i/2)≥(n−c)/2. Combining,

    v2(2^T/z) ≥ n/2 − floor(log2 n) + c(c−6)/2 + 1
                = n/2 − floor(log2 n) − 3.5 + (c−3)^2/2.

The valuation is integral, so even the lowest bound implies ≥b. More strongly the normalized term has valuation ≥(c−3)^2/2−1/2. Once c≥3+sqrt(2k+1), the term vanishes mod 2^k. This proves the cutoff with no need to evaluate the complete count.

The key is that pair gcds pay all but the largest individual two-adic cycle-length cost. It is stronger than bounding the denominator by c log n separately. A fixed k computation is polynomial in numerical n, not in log n.

## Independent replay

An exact integer n!-scaled sum over all partitions matches all 35 archived values n=1..35. For order 100..107, the bounded shell for k=8 consists of at most seven cycles. The code loops through nondecreasing positive lengths with fixed part count, uses the final sum constraint, removes powers of two from the denominator, and inverts its odd part mod 256.

[
  {
    "n": 100,
    "k": 8,
    "b": 41,
    "cap": 7,
    "count": 596763,
    "used": 626,
    "residue": 136,
    "match": true
  },
  {
    "n": 101,
    "k": 8,
    "b": 41,
    "cap": 7,
    "count": 628998,
    "used": 344,
    "residue": 136,
    "match": true
  },
  {
    "n": 102,
    "k": 8,
    "b": 42,
    "cap": 7,
    "count": 662708,
    "used": 622,
    "residue": 28,
    "match": true
  },
  {
    "n": 103,
    "k": 8,
    "b": 42,
    "cap": 7,
    "count": 697870,
    "used": 383,
    "residue": 40,
    "match": true
  },
  {
    "n": 104,
    "k": 8,
    "b": 43,
    "cap": 7,
    "count": 734609,
    "used": 683,
    "residue": 128,
    "match": true
  },
  {
    "n": 105,
    "k": 8,
    "b": 43,
    "cap": 7,
    "count": 772909,
    "used": 384,
    "residue": 8,
    "match": true
  },
  {
    "n": 106,
    "k": 8,
    "b": 44,
    "cap": 7,
    "count": 812893,
    "used": 690,
    "residue": 84,
    "match": true
  },
  {
    "n": 107,
    "k": 8,
    "b": 44,
    "cap": 7,
    "count": 854546,
    "used": 405,
    "residue": 152,
    "match": true
  }
]

Every residue matches the archived full value. In particular only 405 partitions contribute to the low eight normalized bits of the 1504-digit value n=107. The algorithm enumerates 854546 short partitions, not every partition of 107. It does not independently verify the other 1490+ digits at that order.

Compare the [A000568 odd-partition low-bit shell](https://github.com/eliottcassidy2000/each-problem/commit/3b598cc8af235474dee4a1d16c27b70bf93b1d51): both quadratic interaction terms control truncation, but this even-degree graph model requires an additional valuation shift. The shift arises from a largest cycle length, not from a numerical coincidence. A next question is sharpening the universal shift or comparing the normalized residues directly with switching-class tournament counts.
