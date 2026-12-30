# S452 transfer: the exact random gap-mask law, not uniform Zeckendorf weights

Source [S452 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59375-L59385), [stored output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_runner_distance_tournament_s452.out). The archived theorem says that no-lonely configurations correspond to nonempty independent safe-gap masks in C_n. Their counts at n=8,14,16 are 46,842,2206. This note supplies the exact physical probability of every mask and of every number of lonely runners, with a sharp limiting variance. The model is n independent uniform circle points, anchored at a named vertex; it is not the correlated arithmetic time orbit.

Let G_i be cyclic gaps, uniform on the simplex sum G_i=1, G_i>=0. Write S for the number of gaps at least 1/n, and L for the number of lonely vertices, equivalently the number of adjacent 11 pairs in the cyclic binary word B_i=1[G_i>=1/n]. For any prescribed set of s positions, its intersection probability (all safe, not requiring other positions unsafe) is exactly
    P_s=(1-s/n)^(n-1)
by translating the simplex by 1/n on those positions. For a specified *exact* s-bit support the probability is therefore
    w_s = sum_(j=0)^(n-s) (-1)^j binom(n-s,j) P_(s+j).
All masks of the same size have the same physical mass, but masks of different size do not. The empty and full mask have probability zero in this continuous model (full only at all gaps equal).

For 1<=s<n, exactly r nonempty one-runs in the cyclic word correspond to L=s-r. The number of such indexed masks is
    C(n,s,r) = (n/r) binom(s-1,r-1) binom(n-s-1,r-1), 1<=r<=min(s,n-s).
Proof: mark the beginning of one of r one-runs, choose its position in n ways, then compose the s ones and n-s zeros into r positive block lengths each. Divide by r to unmark the starting run. Thus
    Pr(S=s,L=ell) = C(n,s,s-ell)*w_s,
and all impossible indices have zero mass. In particular the exact no-lonely probability is
    sum_(s=1)^floor(n/2) [n/(n-s)] binom(n-s,s) w_s.
This is the cycle independent-set polynomial with *physical simplex weights*, not the unweighted Zeckendorf count or constant fugacity 2. As exact examples: n8=19635/65536 (~0.299606), n14=26416453635/221460595216 (~0.119283), n16=6183291789675/70368744177664 (~0.087870).

## Mean and variance
For n>=4, each L-indicator requires its two adjacent gaps safe, so E L=n P_2. Among ordered pairs of distinct indicators, 2n share one gap (hence require 3), and n(n-3) are disjoint (require 4). Therefore
    Var L = n(P_2-P_2²) + 2n(P_3-P_2²) + n(n-3)(P_4-P_2²).
For n=3 use the same expression with the last term set to zero. From P_j=e^-j[1+(j-j²/2)/n+O(n^-2)] for fixed j,
    E L/n -> e^-2,
    Var L/n -> e^-2+2e^-3-7e^-4.
The negative correction -4e^-4 compared with an iid Bernoulli(e^-1) safe-mask model is the global fixed-mass constraint. In particular L/n converges in probability to e^-2. This makes an explicit physical distinction between the simple independent-set count and the correlated geometry.

## Elementary two-sided exponential bounds
Use G_i=E_i/sum E_i with E_i iid exponential mean one. If sum E_i <= 1.5 n, then any two consecutive E_i >=1.5 give a lonely vertex, so the no-lonely event forces no high-high pair in a fixed bank of floor(n/2) disjoint pairs. Chernoff gives
    Pr(L=0) <= (1-exp(-3))^floor(n/2) + exp[-n(1/2-log(3/2))].
For a lower bound choose a single alternating mask of floor(n/2) designated highs (none adjacent cyclically), ask each high E_i in [1.6,1.8] and every other E_i in [0.2,0.4]. For n>=3 the average E_i is at least 2/3 (minimum at n=3), so every designated low is strictly unsafe. This yields the positive lower bound
    (exp(-1.6)-exp(-1.8))^floor(n/2) *
    (exp(-0.2)-exp(-0.4))^ceil(n/2).
Consequently static no-lonely has exponentially small probability in n, while there are exponentially many (Fibonacci/Lucas) feasible masks. No statement about the measure of an actual speed orbit follows from this iid construction.

## Replay and connections
1,497 exact checks: all mask type counts by direct enumeration for n=3..16; exact probability normalization and two factorial moments through n=22 using integer numerators over n^(n-1). [S451 golden refinement](https://github.com/eliottcassidy2000/each-problem/commit/870e16093a865f504f6ee7a4b2fc35d476625eba) gives a highly structured physical gap law, [S431 nearest cuts](https://github.com/eliottcassidy2000/each-problem/commit/0eb4100667ca68a8e5e3858410d9e3981e0408b1) gives a distinct observer of the same simplex, and [S450 marked facets](https://github.com/eliottcassidy2000/each-problem/commit/af008bdd55678ad881c487f8fa266646dc622449) restores physical endpoint labels. The [shared-phase fence](https://github.com/eliottcassidy2000/each-problem/commit/8702cafded31402cbb862bb0a7cd0a3cab49ecd3) and its marked runner correlations remain vital: the missing step for arithmetic LRC is a time-dependent gap-mask constraint, not the null-model probability itself.
