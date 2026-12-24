# Hook deletion deck recovers odd-cycle length partitions through support 17

Source [KPS S16](https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361), hook palindrome and odd-cycle expansion. Its universal real-rootedness assertion for triangle packs was already refuted by THM-025. The following is a different exact observer.

Let H_T(t) be the hook coefficient polynomial, where coefficient t^j counts permutations with descent set the suffix of length j. The archived odd-cycle power-sum expansion and exterior-standard-representation character identity give

    H_T(t)=Σ_P 2^{|P|}(1+t)^(n−s−1) ∏_{l∈P}(1+t^l),

where P is a vertex-disjoint odd directed cycle pack of support size s; lengths l≥3, each named cycle counted. For empty pack this is (1+t)^(n−1). Indeed hook characters are traces of exterior powers of the standard representation; a permutation cycle contributes det(I+tσ)=1−(−t)^l and deleting the trivial line divides by 1+t. This elementary character read explains the palindrome (all lengths odd). The defining expansion is the source's cited identity, not a new proof of it.

Set u=t/(1+t)^2 and p_l(u)=α^l+β^l, α+β=1, αβ=u. p_0=2,p_1=1,p_l=p_{l−1}−u p_{l−2}. Divide H_T by (1+t)^(n−1) to obtain polynomial Q_T(u)=Σ_P 2^{|P|}∏p_l(u). For empty subcard set Q=1. Given **aggregate hook sums at each retained size r**, normalize each sum, then recover B_s(u)=Σ_{P with support size s}2^{|P|}∏p_l(u) by triangular inversion:
    Σ_{|R|=r}Q_{T[R]} = Σ_{s≤r} binom(n−s,r−s) B_s.
Inclusion multiplicity is literal, no independence assumption. Marked individual hook decks suffice but aggregates suffice too.

## Exact first formal obstruction
For each s, columns indexed by partitions of s into odd parts ≥3 are products ∏p_l. Their ranks and number of columns agree through s=17; first loss at s=18: 8 columns rank 6. Thus the aggregate observer recovers every length-partition count of support ≤17 at ANY n, regardless of the indistinguishable larger supports. At s=18 the ordered columns are 3^6, 3^3+9, 3+3+5+7, 3+5+5+5, 3+15, 5+13, 7+11, 9+9. Two independent unweighted kernel vectors are (-1,10,-15,10,-4,-15,15,0) and (-1,5,0,0,-9,0,0,5). Multiplying each coordinate by 2^(6−number of parts) produces actual integer weighted-column kernel vectors. This is a **formal** observer obstruction, not proof that two tournaments realize it. Rank check via exact primitive-row elimination: generate partitions nondecreasing recursively; generate p_l by recurrence; multiply, zero-pad then eliminate by integer cross multiplication and gcd normalization. Full rank table (s, columns, rank): (3,1,1),(4,0,0),(5,1,1),(6,1,1),(7,1,1),(8,1,1),(9,2,2),(10,2,2),(11,2,2),(12,3,3),(13,3,3),(14,4,4),(15,5,5),(16,5,5),(17,6,6),(18,8,6). Both kernels check by direct polynomial addition.

Independent hook formula control: 30 random boards each n=3..7; enumerate suffix-descent permutations, then enumerate all directed cycles starting at the least vertex, all disjoint packs and the displayed polynomial. All 750 hook coefficients agree.

Crosslinks: [six-site zeta and mediants](https://github.com/eliottcassidy2000/math/commit/eba8c1f3e4a4ab3f84768a05644cef44538631b9), [subset Möbius boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite-support zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). Peer [golden deletion collision repair](https://github.com/eliottcassidy2000/each-problem/commit/975dc3366c11211ae245451fd09e522c4ee19bf8) isolates literal support via deletion multiplicities as well; here the full hook transform has its own finite formal rank frontier. Next: can structural tournament inequalities kill the two formal kernels at support eighteen?
