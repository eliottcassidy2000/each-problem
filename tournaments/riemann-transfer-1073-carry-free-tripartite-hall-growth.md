# Transfer 1073: simultaneous carry-free tripartitions improve the Hall-deficit exponent

2027-01-01; stable archive ID dated-prime_power_bijections_session_20261020. Read [the session map](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_power_bijections_session_20261020/README.md), [publication ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_power_bijections_session_20261020/PUBLICATION_LEDGER.md), and actual [bipartite Hall growth proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/uniform_equivariance_obstruction_20261020/PRIME_POWER_HALL_GROWTH.md). The source's successor resolves its proposed q=25 test, so no duplicate claim here. We instead strengthen the square-root Hall-deficit lower bound for the source's precise stabilizer-containment problems, for BOTH tournaments vs sign-even graphs and switching classes vs sign-even Eulerian graphs.

## Theorem

For n_b+1=3^a 5^b where a is the least integer with 3^a>=5^b, put M=5^b. There is an absolute positive c such that for all sufficiently large b,

    D_T(n_b) >= D_lower(n_b),     D_C(n_b) >= D_lower(n_b),
    D_lower(n_b) = c n_b^(1/2+(1-beta)/4),
    beta = log(3^3/3!)/(3 log 3) + log(5^5/5!)/(5 log 5)
         = 0.861429575068281... .

The exponent is 0.534642606232929..., strictly greater than 1/2. In particular both deficits divided by sqrt(n_b) diverge along this same source subsequence. No assumption about statistical independence of base-3 and base-5 digits of an integer is used.

## Inherited Hall input and the new carriers

Use precisely the inherited source inequality D(n)>=|B_3 intersect B_5|, where the two B predicates refer to target isomorphism types containing *full ambient* Sylow subgroups. Its proof uses the single-prime Walsh equalities, disjointness of the two source sectors, and stabilizer containment. We do not assume that arbitrary natural bijections satisfy this condition.

Instead of bipartitions, take complete tripartite graphs with part sizes

    ell, k, n-ell-k,

with ell,k even, 2<=ell<=L, M/4<=k<=M/2, and L=floor(sqrt(M/10000)). For large M all three sizes are distinct, ordered increasingly, and sum to even n. The graph is Eulerian since all part sizes are even; it is sign-even by orienting edges in the increasing part-size order, which every automorphism preserves. The three part sizes can be recovered as the equivalence classes of nonadjacency (including equality), so each qualifying (ell,k) gives a distinct type. The automorphism order is exactly ell! k! (n-ell-k)!.

The index in S_n is binom(n,k+ell) binom(k+ell,ell). The first factor is prime to 3 and 5 since k+ell<M and the bottom a/b digits of n in those bases are all maximal, as in the source. The second factor is simultaneously a unit iff adding ell and k in each base has no carries. This leaves a new counting question with one freely varying short side ell and a long middle side k.

## Exact CRT density, not a cross-base independence hypothesis

Fix ell<=L. Let t_p be least with p^t_p>L. If e_(p,j)(ell) are the base-p digits, set

    delta_p(ell)= product_(j=0)^(t_p-1) (p-e_(p,j)(ell))/p,
    delta(ell)=delta_3(ell) delta_5(ell).

The permitted residue classes of k mod p^t_p are exactly the independent choices of digits 0,...,p-1-e_(p,j); higher digits of ell are zero and impose no conditions. Consequently CRT gives exactly delta(ell) fraction of classes modulo 3^t_3 5^t_5, and exactly delta(ell)/2 fraction of all classes modulo T=2*3^t_3*5^t_5 once k is required even. Independence here concerns residue choices of k with fixed ell, NOT the digits of ell across different bases.

Since p^t_p<=pL for positive integer L, T<=30 L²<=0.003 M. In the integer interval [M/4,M/2] of length N>=M/5 for large M, there are at least N/(2T) complete T-blocks. It follows that each even ell admits at least M delta(ell)/20 even choices of k. We have already checked that k+ell<M and that the three part sizes are distinct.

## The mean logarithmic carry price

Write f_p(e)=log((p-e)/p). Its mean over a uniform base-p digit is

    mu_p = (1/p) log(p!/p^p).

Take the actual even ell=2,4,...,2 floor(L/2). For a fixed digit j, the sequence of ell mod p^(j+1) runs through every residue during a period of p^(j+1) consecutive terms (2 is a unit mod p). Full periods have digit average mu_p; the incomplete period changes the average by at most O_p(p^(j+1)/L). Summing up to t_p-1 gives O_p(1), since sum_{j<t_p} p^(j+1) = O_p(L). Thus

    mean_even ell log delta_p(ell)
       = t_p mu_p + O_p(1)
       = (mu_p/log p) log L + O_p(1).

Adding the two exact mean identities needs no common-base distribution estimate. Jensen's inequality (geometric mean <= arithmetic mean) now gives

    sum_even ell<=L delta(ell) >= c_1 L^(1-beta).

Both summands of beta are strictly less than 1/2: for p=3, (3^3/3!)²<3^3, and similarly for p=5. So beta<1 without numerical logarithmic assumptions. This is the source of the extra power beyond one freely chosen small bipartition.

Combining counts gives at least c_2 M L^(1-beta) distinct marked tripartition types in B_3 intersect B_5, all Eulerian as well. Since L is of order sqrt M and M²<=n_b+1<3 M², this is the claimed exponent and proves both bounds. The source's old sqrt(n) lower bound followed from one freely chosen side; the second side now has a sublinear but growing carry-density budget rather than costing a full reciprocal power.

## Independent finite controls

Integer replay (no logarithmic computations in the residue tests): for L=2,4,8,16,32,64 enumerate the full even residue bank modulo T=2*3^t3*5^t5 for each even ell<=L. Count directly by digitwise carry tests and compare with T delta(ell)/2 using exact integer products of per-digit allowed counts. Summed counts of allowed residues across ell are respectively 3,13,121,695,16551,22206. For M=625,3125,15625,78125, using a less conservative sample L=floor(sqrt(M/100)) (2,5,12,27) enumerate each even pair ell,k with k in [M/4,M/2]; simultaneous carry-free counts are 16,113,1891,11244. All such pairs have k+ell<M and three distinct even sizes for associated n_b. Across both passes 631,941 direct simultaneous carry tests. These are finite controls on the CRT rule, not evidence substituted for the asymptotic Jensen proof. The small finite samples are not claimed to beat the source's old full bipartite bank numerically.

## Cross-repository inspiration and frontier

* [Crossed CRT flip masks at 45 and 63](https://github.com/eliottcassidy2000/math/commit/2304e93ba5c855c90909514783450a1ae24f28d0): retain both prime coordinate systems, then use a literal product only after fixed-mark CRT.
* [Pair-normalized Pascal mass](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122): the new third part requires two simultaneous binomial coefficients rather than extrapolating the bipartite capacity.
* [Skew residue chart and parity](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa): the parity mark is an actual separate local restriction (Eulerian), not a surrogate for sign-evenness.
* Peer Euclid's [Burnside odd/even valuation refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798818269924069), with [mod-four correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798818282780069), likewise uses literal gcd/partition budgets instead of a parity-only census. Our carry-free construction is a multi-prime lower bound on an intersection of TARGET stabilizer sectors, not a formula for total tournament counts.

Next question: can a hierarchical bank of four or more distinct even parts preserve enough simultaneous digit capacity to push the exponent higher? A sharper joint digit-distribution theorem could improve the Jensen exponent; none is assumed here. The result does not yield a bijection of unlabeled types, exact deficit, Chan-Pak extremality, or a global all-n growth law.
