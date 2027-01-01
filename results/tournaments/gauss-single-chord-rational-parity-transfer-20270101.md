# Four-state-free rational transfer for arbitrary chord gaps
Extends [Cauchy's exact support correction](https://github.com/eliottcassidy2000/each-problem/commit/10b80bead7cfa289d80b228973566a55fc176235), retaining every named support multiplicity but summing the 2^gap subsets in a constant-order recurrence.

For the consecutive-up/long-down tournament, flip j->i (j-i>=2) to i->j. In Cauchy's formula fix the first and last run lengths r=b-j+1 and l=i-a+1. Let L=1[l=1], R=1[r=1], g=j-i-1. Write K_g(u,x) for the interior sum before the odd total length filter, weighting each selected interior vertex by u, every other old odd cycle by x. We only need u=+1,-1. The interior objects are exactly words of tiles:
- selected singleton S=u z;
- selected run of length >=2, sum (uz)^k=(z²)/(1-uz);
- unselected singleton z;
- unselected old odd-cycle tile of length >=3, weight x z³/(1-z²).
Indeed tiling each unselected gap by monomers and literal odd intervals is exactly its base packing P_gap(x). Partitioning selected blocks into consecutive run tiles accounts for their actual path multiplicity. No two selected singletons may be adjacent; forbid a selected singleton touching the left/right boundary if L/R=1. All other adjacencies legal. This counts the same terms with the same coefficients, not merely a numerical approximation.

Put S=uz and K=z+z²/(1-uz)+xz³/(1-z²). The two-state transition matrix for previous singleton flag (rows old flag, columns new flag) is [[K,S],[K,0]]. The series for the full words is obtained by starting at flag L, allowing all terminal flags if R=0, only 0 if R=1, and taking the geometric inverse of I-M. Set
 N=z+z²+(x+u-1)z³,
 D=1-z-(2+u)z²-(x+2u-1)z³-u(x+u-1)z⁴.
Then the three rational series are
 (L,R)=(0,0): (1+uz)(1-z²)/D;
 (0,1) or (1,0): (1-z²)/D;
 (1,1): N/D.
Their z^g coefficients are exactly K_g. Thus compute by a fourth-order recurrence, in O(g) polynomial-ring operations (or O(log g) for a single fixed numerical x by companion matrix powering).

The odd support filter is [K_g(+1,x)-(-1)^(l+r)K_g(-1,x)]/2. Multiply this by P_(a-1)(x)P_(n-b)(x), sum l,r, multiply by x, and subtract [j-i even]xP_(i-1)P_(n-j), exactly as in Cauchy's formula. The outer sum can be split into the singleton/nonsingleton and even/odd length classes on each side: each class contributes its product of two one-dimensional sums times the shared recurrence coefficient. So the entire single-chord correction costs O(n) ring operations once the base packing sequence is read, rather than exponential in the gap. This counts paths on setting x=2 by the odd-packing identity, not a direct general Chan–Pak representation.

## Exact Hamilton-weight parity cancellation
At x=2,u=-1 the denominator is (1-z)^2(1+z). The three series above collapse to
  1, 1/(1-z), z/(1-z)^2.
For every actual gap g>=1 the signed interior imbalance is respectively 0,1,g. In particular when BOTH boundary runs are nonsingletons there is perfect equality of even/odd selected support weight, at EVERY gap. With one singleton there is a unit imbalance and with both a linear imbalance. This sharp residual depends on the literal boundary marks. At u=+1 the denominator factors as (1+z)(1-2z-z²-2z³), agreeing with the two-color Perron root in Ramanujan's path-growth result. The factor at -1 is only a boundary term; the even/odd balance is exponentially accurate in large gap but the exact residual is not always zero.

Exact replay: all three flag types (both one-singleton orientations checked separately), both u signs, x=0,1,2,3, and g=0,...,8: 288 integer comparisons. Enumerate literal selected subsets, partition each selected block into runs subject to the singleton neighbor flags, multiply the P unselected-gap weights, and compare the recurrence D times the coefficient series with the stated numerator. All agree. The all-gap result follows from the tile bijection, not extrapolation.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3).
