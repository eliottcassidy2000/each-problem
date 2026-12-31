# A finite two-convergent rate for joint Collatz clock residues

Take T(n)=n/2 on even n and (3n+1)/2 otherwise. Write τ for steps to 1 and ω for odd steps before first reaching 1. For a pair of roots of unity u,v not both 1 let F(n)=u^τ v^ω on the basin of 1, zero off it. Let A(Y) be its mean through integer Y. This refines the [total-time transfer](https://github.com/eliottcassidy2000/each-problem/commit/fe843fdbcad0a0c62bd2a9bbf9456880f40abffc), using **only the unit-translation upper tail** of [the affine coalescence note](https://github.com/eliottcassidy2000/each-problem/commit/1fd4105bbe4c670722ba65b08c84dd319fd8e86b) for the asymptotic part.

## Effective finite inequality, independent of any tail theorem

For any integer t≥1 enumerate y=0,…,2^t−1. Let d_t be the fraction for which y and y+1 do not have both the same T^t-image and the same odd-letter count through t. Put

    E = d_t + (2·2^t+5)/X.

For every integer X≥1 and any nonnegative integers P,Q with u^P v^Q≠1,

    |A(X)| ≤ [10(P+Q) E + 2 |P log 2 − Q log 3|] / |u^P v^Q−1|.

Take the minimum with one and over choices. In particular either of two consecutive continued-fraction convergents P/Q of log₂ 3 must have a nontrivial phase, since their determinant is ±1.

Proof. Both length-t words are fixed on a dyadic class. Equal slopes make equal-image success independent of the lift. For n>2^t neither start can reach 1 before t since T^j(n)≥n/2^j. Consequently the number D(Y) of unequal neighbors F(n)≠F(n+1), 1≤n≤Y, satisfies D(Y)≤Y d_t+2·2^t. This is valid even when the common continuation diverges.

We have F(2n)=u F(n), F(2n+1)=uv F(3n+2) for n≥1. Grouping through 2Y in pairs shows |A(2Y)−u A(Y)|≤D(2Y)/Y. In triples shift the summation range to 3,…,3Y+2 (cost at most 4/(3Y)), replace each triple by three copies of its last entry (cost ≤4D(3Y+1)/(3Y)), then compare F(3n+2) to F(2n)/(uv) (cost ≤2D(2Y)/Y). Hence |A(3Y)−v^(−1) A(Y)|≤10 E uniformly for Y≥X, as is the doubling error. In particular no rate for a slope-three coalescence problem is needed.

Telescope upward from X to 2^P X and 3^Q X. The two means differ by at most twice the absolute log length ratio, since the summands have modulus ≤1. This proves the bound without needing to compute any orbit through those large cutoffs.

## A power of log X from the reported translation estimate

Under the cited d_t ≪ t^(−1/2) upper bound (same-time merging at unequal slopes adds at most one 2-adic point per cylinder, so does not change Haar probability), take t=floor(log₂ X/2). Then E≪(log X)^(−1/2). Let L be the least common multiple of the orders of u,v. For any admissible nontrivial phase the denominator is ≥4/L.

Use κ=7.616 from [Rhin's linear-form estimate as stated in Siefken, Proposition 31](https://www.math.toronto.edu/siefkenj/homepage/papers/kc-minimality.pdf#page=27) for integer linear combinations of log 2 and log 3, **not** an irrationality estimate for log 3 alone. Consecutive convergent denominators satisfy q_(j+1)≪q_j^κ. Choose the last q_j≤T=(log X)^(κ/(2κ+2)). For this convergent and its predecessor, both approximation errors |P log 2−Q log 3| are O(1/q_j)=O(T^(−1/κ)), and P+Q=O(T). One of the two phases works, giving

    |A(X)| ≪ L (log X)^(−1/17.232).

More generally the exponent is 1/(2κ+2) with any valid homogeneous lower exponent κ. For fixed moduli M,N, Fourier inversion gives that rate for the ambient discrepancy of every joint residue cell from the basin mass divided by MN. This neither assumes nor establishes that the basin has full density. The finite inequality is often more useful than the asymptotic exponent and does not depend on an implicit coalescence constant.