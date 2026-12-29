# Ternary win/draw/loss tournaments: four different score-return clocks

Chronological transfer 1055, [S20bc ternary tournaments](https://github.com/eliottcassidy2000/math/commit/df5ae1208c752eded9348b39ec24dc8c25bf20b1). The source's supposed universal (1/3)_m/m! return probability confuses the alphabet with the selected physical score register. This transfer computes the exact answer for four common score conventions.

Independently put one of win, draw, loss with equal probability on every unordered pair. Choose a pair uniformly, and replace its result by either of the other two uniformly. Let m=n-2. Define
- B_m(p)=sum_j binom(m,j)^2 p^(2j)(1-p)^(2m-2j), binomial count collision.
- T_m=sum_{a+b+c=m} (m!/(a!b!c!))² / 3^(2m), ternary count collision.
- D_m(j)=3^(-2m)[z^(2m+j)](1+z+z²)^(2m), difference between two independent m-step sums of uniform {0,1,2}.
- S_m=3^(-2m)[z^0] [(1+z+z³)(1+z^-1+z^-3)]^m, soccer-score collision.

**Theorem.** The probabilities that the sorted score multiset is unchanged are exactly:
1. Wins only: B_m(1/3)/3.
2. Named per-site (wins,draws) pairs as an unmarked multiset: T_m/3.
3. Two points for win, one for draw, zero for loss: [D_m(0)+2 D_m(1)]/3.
4. Three points for win, one for draw, zero for loss: S_m/3.

Proof. All unchanged vertices cancel in the multiset comparison, so only the two endpoint scores enter. Changing a win/loss to a draw or vice versa changes total wins and total draws, and changes total points for the 3-1-0 system. In these three conventions only the win↔loss replacements are candidates, occurring with probability 1/3. For such a reversal the two point values must exchange, exactly when the residual endpoint wins, the complete residual record, or the residual 3-1-0 points respectively agree. The residual data from the other m opponents are independent across the two endpoints, so the displayed collision probabilities result.

For 2-1-0 the pair's total is constant for every result. Write a,b for the unchanged outside points. A win↔loss replacement compares the pair of endpoint scores {a+2,b} with {a,b+2}, which is equal iff a=b. A win↔draw or loss↔draw replacement compares {a+2,b} with {a+1,b+1} (or the symmetric case), which is equal iff b=a+1. Every result has two replacement choices; two of the six directed changes are reversals, four are win/draw moves. The distribution of outside difference is symmetric, giving the formula.

The leading asymptotics and first coefficients (uniform m→∞ with fixed convention) are
- wins only: (8πm)^(-1/2)[1-3/(32m)+O(m^-2)];
- full record: sqrt(3)/(4πm)[1-1/(4m)+O(m^-2)];
- 2-1-0: sqrt(3/(8πm))[1-11/(32m)+O(m^-2)];
- 3-1-0: (56πm)^(-1/2)[1+O(m^-1)].

The first two follow from the [multinomial collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/915c3d428ce12844824d41bc4cc5dc3b91455416). For the 2-1-0 law a single difference has variance 4/3 and fourth cumulant -4/3; the one-dimensional Fourier expansion at bounded integer displacement j gives
D_m(j)=sqrt(3/(8πm))[1-(3/32+3j²/8)/m+O(m^-2)].
For 3-1-0 the single-endpoint variance is 14/9, giving difference variance 28/9 and the stated leading term. All scalar difference distributions have span one; the independent Fourier proof has a unique torus saddle. Thus a rank-two record changes the exponent from 1/2 to 1, while choosing a different scalar points convention changes the constant and allowable local moves without changing the exponent.

Exact physical enumeration for the fixed pair {0,1} (all 3^binom(n,2) boards, both replacements):
|n|trials|wins only|full record|2-1-0|3-1-0|
|--:|--:|--:|--:|--:|--:|
|3|54|10|6|14|6|
|4|1458|198|90|306|90|
|5|118098|13230|5022|21222|5346|

The old n=3 claimed 1/3 is not any of these exact four fractions.

## Path-polynomial repair of the weak/strict distinction

For a fixed ternary board, assign each weak Hamilton path weight z^(number of traversed ties). Their sum P_T(z) has nonnegative integer coefficients, P_T(0)=H_strict, P_T(1)=H_weak. Independently orient all tied pairs by a fair coin. The expected ordinary Hamilton-path count of the resulting tournament is exactly P_T(1/2), since each path imposes that many independent tie choices. In particular Rédei gives P_T(1/2)>=1 and hence H_weak>=1; it gives no positive strict-path guarantee. For a transitive total order with just one tie i<j, strict count is 0 when j=i+1 and 1 otherwise. The weak count is 1+2^(j-i-1) (a path using the newly allowed backward edge has the same enumeration as its corresponding reversed-edge path), so the archive's universal strict count 1 misses the adjacent case.

## Archive and peer crosswalk

- [Ordinary ternary tournament tower rung](https://github.com/eliottcassidy2000/math/commit/023f4250c8c0652544908d2a585c7f4d511ea761): ternary relational structure has more than one retained register.
- [Ternary elliptic tournament automorphisms](https://github.com/eliottcassidy2000/math/commit/4fa1a1c7024863fa0729b590790dca629aba1ea8): actual symmetries must preserve the chosen relation, not a score total alone.
- [Ternary transitive-face Hilbert/homotopy recurrence](https://github.com/eliottcassidy2000/math/commit/2a3ba4bcebc102ccefcd15db124092df8aeec23d): ties affect topology and strict path feasibility; here tie weights interpolate the two path conventions exactly.
- [Peer's binding cross-matrix ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/4cf8e7ef2361f6bd7f2424d5d4e880f75a26fc61): the two-way record sees more than a scalar score. Unlike that bank the present local-return collision can be calculated from independent outside endpoint records.

Next: derive matching-bank covariance and exact support for the full ternary record, and extend path-polynomial coefficients to arbitrary tie carriers without counting invalid paths. No unrestricted proof of Chan–Pak, Collatz, or Hardy.
