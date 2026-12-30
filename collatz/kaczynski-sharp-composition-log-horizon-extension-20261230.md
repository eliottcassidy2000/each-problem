# Inverse Collatz: sharper physical horizon from exact composition entropy

This extends Shannon's [all-exponent logarithmic horizon law](https://github.com/eliottcassidy2000/each-problem/commit/e3bf6a8a69b9741d36394070fddf0a5882a149e4). Unlike my two-price Haar enclosure, this is a two-sided **physical growing-horizon** theorem; it still does not exchange an unrestricted infinite union and natural density.

Let α=log₂3, B=α^α/(α−1)^(α−1)=2.83951373049775… . It is strictly less than 3. For any function K(M)→∞ satisfying

    B^K(M)/(M sqrt(K(M))) → 0,

with K(M)=O(log M), the proportion of odd y∈[M,2M) possessing a smaller positive odd inverse ancestor in ≤K(M) accelerated inverse steps tends to the all-exponent Haar proxy union μ.

In particular this holds uniformly as far as

    K(M) ≤ [log M + (1/2−ε) log log M]/log B

for every fixed ε>0. The leading horizon is 1.0526808586… times log₃ M, with a genuine log-log allowance. The same conclusion holds at equality in the leading logarithmic coefficient.

## Proof

At a first physical hit all earlier endpoints are at least y≥M. Thus the total exponent A obeys 2^A<3^k(1−1/(2M))^(-k), as in Shannon's argument. For k≤K(M)=O(log M), this gives A≤αk+1 once M is sufficiently large. A first proxy hit also satisfies this cost cap.

The number of length-k positive compositions with total ≤floor(αk+1) is exactly binom(floor(αk+1),k), by the hockey-stick identity. Uniform Stirling upper/lower factorial bounds with α>1 fixed and bounded rounding error give a constant C with

    binom(floor(αk+1),k) ≤ C B^k / sqrt(k)

for all k≥1. (Equivalently this is the optimized geometric-tilt entropy with its correct local prefactor.) Every exponent word defines one legal cylinder mod3^k. Each such cylinder contains ≤#odd([M,2M))/3^k +1 odd seeds. Therefore, for fixed k0, the normalized physical contribution of first hits after k0 and through K is at most

    C Σ_{k>k0} (B/3)^k / sqrt(k) + O(B^K/(M sqrt(K))).

For the counting-error term, the sum of B^k/sqrt(k) through K is O(B^K/sqrt(K)), using the geometric tail after splitting at K/2; the same bound holds with finite initial terms. This proves uniform tail control at the claimed growing horizon. For any fixed depth k0, physical and proxy events have identical limiting density: finitely many words need be considered and affine slope is never exactly1. Take M→∞, then k0→∞. The Haar first-hit union is increasing and its own word tail obeys the first term, so the physical limit is μ.

At the advertised K bound, B^K/(M sqrt(K))=O((log M)^(-ε)) in the critical region, and smaller K is easier. The argument does NOT give any upper density control for physical first hits at arbitrarily larger lengths. The threshold is a limit of this word-count argument, not proven optimal for the actual union (overlaps can save further). The original forward Collatz conjecture remains open.
