# Tied-rate full-tiling determinant: the all-zero exceptional base orders are exactly 6 and 15

Extends the [generic marked inflation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/55713fbfd673f271f00fc1a89a330bc437e4c018) and the peer's [literal cancellation at order 15](https://app.slack.com/archives/C0CR5PHT4LR/p1798461213561039). A short 2-adic power-series certificate classifies ALL base orders where stretching all full-tiling sites can yield even a single zero eigenvalue. This leaves only one base for the difficult heterogeneous ties.

For T_n the full-tiling tournament, let a_n=det(-A(T_n)), with a_0=1. Then

a_n=0 for nonnegative n **if and only if** n in {1,2,6,15}.

Consequently for n>=3 the only possible singular base orders are 6 and 15; if every site of any other base order is inflated by arbitrary positive transitive sizes, the resulting literal tournament is still nonsingular. Both exceptional bases with equal sizes t have zero multiplicity exactly t. Base six satisfies the half-order bound for every choice of positive sizes (including ties). Base fifteen satisfies it at least for all choices with max_i t_i <2 min_i t_i; unrestricted heterogeneous ties there remain open. These facts are about one family and do not establish the general strong tournament bound.

## 1. Integer recurrence and exact 2-adic charts

Every directed simple cycle of T_n is a consecutive interval of length >=3. Thus a_n is the signed full-line tiling count with one factor -1 per interval, generating series (1-z)/(1-z+z³). Therefore a_0=1, a_1=a_2=0, a_n=a_(n-1)-a_(n-3) for n>=3. Extend backwards uniquely in integers, since the recurrence is reversible. In particular a_-1=0, a_-2=1.

Write v=(1,0,1)^T=(a_0,a_-1,a_-2), and

M=[[1,0,-1],[1,0,0],[0,1,0]], so a_n=e_1^T M^n v.

Direct multiplication gives M^14=I+K with K=[[-8,0,4],[-4,-4,0],[0,-4,-4]], every entry divisible by 4. For each j=0,...,13 interpolate the residue branch with a convergent power series on Z_2:

F_j(z)=sum_{r>=0} binom(z,r) e_1^T K^r M^j v.

For nonnegative integer z this is the exact matrix binomial theorem; at z=-1 it is the convergent geometric inverse of I+K corresponding to one backwards period. The terms expand as polynomials in z whose coefficients all have valuations >=2r-v2(r!)>=r+1 for r>=1. Therefore the series converges coefficientwise and uniformly on Z_2, with all terms r>=4 having every coefficient divisible by 2^5.

Put b_r=e_1^T K^r M^j v for 0<=r<=3. The four coefficients of the degree-three truncated series, multiplied by 6, are

(6b_0, 6b_1-3b_2+2b_3, 3b_2-3b_3, b_3).

Exact matrix multiplications give the following valuation rows **after dividing by 6** for the relevant even constant branches. Other branches j=0,3,4,5,7,10,11,12 have odd constant and all nonconstant coefficients divisible by 2, so no zeros.

j | (v2 coeff 0,1,2,3) | last index at minimum
1 | (infty,3,3,7) | 2
2 | (infty,2,3,5) | 1
6 | (infty,2,7,5) | 1
8 | (1,3,3,6) | 0
9 | (1,2,3,5) | 0
13 | (2,2,4,5) | 1

For verification, the corresponding integer numerators are:
j=1: (0,560,-816,256);
j=2: (0,1064,-1488,448);
j=6: (0,-1624,2304,-704);
j=8: (12,-1712,2256,-640);
j=9: (12,-88,-48,64);
j=13: (-24,1800,-2208,576).
The tail is divisible by 2^5 at EVERY coefficient, so cannot alter any indexed minimum or create a tie at it.

## 2. Root-count bound (proof included)

For a convergent power series over Q_2 with coefficients tending to zero, suppose the largest index attaining the minimum coefficient valuation is d. Then it has at most d distinct roots in Z_2. To see this, for a root a∈Z_2 divide by z-a using coefficients g_i=sum_{j>i} c_j a^(j-i-1), which converge and tend to zero. The identity f=(z-a)g follows by coefficient comparison using f(a)=0. If the minimal valuation of f's coefficients is h and its last index is d, the coefficient g_(d-1)=c_d plus a tail of strictly greater valuation has valuation h, while all g_i for i>=d have greater valuation and no g_i has smaller. Thus division reduces the largest index exactly by one. Induct over distinct roots; d=0 immediately allows no root. This proves the required form of Strassmann's theorem without further input.

The two possible roots in branch j=1 are already occupied by z=0 and z=1, corresponding to n=1,15, whose recurrence values are zero. Branches j=2,6 have their single possible root at z=0, n=2,6. Branches j=8,9 have none. Branch j=13 has its one possible Z_2 root already occupied by z=-1, corresponding to n=-1 (verified by the backwards recurrence and convergent inverse matrix). There are therefore no other nonnegative integer zeros. A finite sweep up to n=10,000 also reproduces exactly {1,2,6,15}, but the result is proved for every n by the analytic branch count. Note that ignoring the negative-index root would leave one false candidate branch.

## 3. Consequences for transitive inflation, including ties

Let every site be inflated by a transitive block with arbitrary positive size t_i. Using the earlier marked determinant expansion, write c_J=det(-A on original sites not in J) and Q_i=(1+x)^t_i-x^t_i. Then the characteristic polynomial is

sum_{J} c_J x^(sum_J t_i) product_{i notin J} Q_i.

At x=0 all terms except c_empty vanish since t_i>0; Q_i(0)=1. Thus a base not in {6,15} for n>=3 is nonsingular after arbitrary such inflation, independently of tied rates.

For equal sizes t, the singleton coefficient sum at a singular base n is sum_i a_(i-1)a_(n-i), as deleting a site splits the full-tiling tournament into two ordinal intervals. At n=6 this sum is -2; at n=15 it is -9. The constant term vanishes, so the first nonzero aggregate is j=1 and the zero multiplicity is exactly t at both orders, not half of the total nt.

For n=6 every nonzero c_J with J nonempty and not all six sites is negative: the remaining 1..5 sites can be fully covered by cycles only if exactly one interval of length 3..5 covers them, in which case c_J=-1. The empty remaining set gives +1 but has total exponent N=sum t_i. Since each endpoint deletion gives a supported negative singleton, some negative term has exponent <=min(t_1,t_6)<N/2. At the minimum supported exponent all coefficients have the same negative sign, so no cancellation is possible even with arbitrary ties. Thus v0(P)<=min(t_1,t_6)<N/2.

For n=15 the singleton signs are mixed: in site order they equal (-3,0,0,1,-1,-2,0,1,0,-2,-1,1,0,0,-3). Their sum is -9, so at least one tied singleton group has nonzero coefficient. If max t_i <2 min t_i, then all singleton exponents precede all multisite exponents, and all individual singleton terms have common prefactor product_i Q_i / Q_{t_i}. Within an equal-size group the whole terms cancel precisely if coefficient sum is zero. The earliest nonzero singleton group then has zero valuation its common t_i <=max t_i<N/2, proving the stated near-uniform regime. The strict comparable-size hypothesis is important: otherwise multisite exponents can coincide with singleton ones. The peer's n15 example can indeed cancel the leading singleton group. We do not claim all heterogeneous rates at n15 are controlled.

A useful exact reduction for those remaining ties is y=x/(1+x). Divide the characteristic polynomial by (1+x)^N and expand each Q_i=(1+x)^t_i(1-y^{t_i}). The result equals

sum_{K subset [n]} d_K y^(sum_K t_i),
d_K=sum_{J subset K} (-1)^(|K|-|J|) c_J.

Thus ALL tied cancellations (including the higher parts of the Q factors) are encoded by equality of scalar subset weights in a fixed Boolean Möbius coefficient table. This is a finite signed-support problem at n=15 only. In particular checking first groups of c_J alone beyond the smallest rate may miss the shifted terms, whereas d_K handles them exactly. The table is defined without symbolic manipulation of large inflated matrices.

Three archive lenses: [pair automaton DP audit](https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709) emphasizes correct initial boundary states; [mod-14 tight census](https://github.com/eliottcassidy2000/math/commit/026d2d9df32057b2523b2666f375a02ad1306613) suggests literal residue branches with a completeness proof, here supplied by the root-count bound; [L2 cancellation audit](https://github.com/eliottcassidy2000/math/commit/7ea10b8c55ed0ef8d1b0ccff719b678adee12ffa) distinguishes actual signed cancellation from a support bound. No general strong-tournament half-order theorem follows.
