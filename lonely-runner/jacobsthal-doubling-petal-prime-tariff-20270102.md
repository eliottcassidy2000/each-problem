# Prime tariff and limiting distribution of the Jacobsthal doubling gate

Actual source: [S125](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48444-L48466), [literal window code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_ap_gw_common_conditions_codex_s124.py), [later avoided-arc check](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lrc_tight_doubling_jacobsthal_confirm_opus_20260630.py), [rigid skeleton audit](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/the-census-splits-rigid-unit-skeleton-and-one-doubling.md).

## Exact one-doubling scope

Let N/2<v<N, v>=3, d=N-v, and S={1,...,N-1} minus v plus 2v. Its clearance M(S)=1/N if and only if every integer b in [d,2d-1] has gcd(b,v)>1. Here is the literal reason for the known window. By Dirichlet, an escape point t would require ||vt||<=1/N and every other original runner strictly safe. Write t=(a+x)/v with |x|<=1/N. The numerator a must be coprime to v, since otherwise the smaller reduced denominator runner is not strictly safe. Reflect x if needed. The doubled runner is safe iff x>1/(2N), as 2x<=2/N<=1/2 (N>=4). Among j≠v with 1<=j<N, the only threatening residue is ja=-1 mod v: for that residue the distance is (1-jx)/v, since jx<1, and for all others (including +1) the distance exceeds 1/N. More explicitly, residues 2,...,v-2 stay at least (1+epsilon)/v from either integer, and residue +1 stays between 1/v and 2/v with v>=3. The largest j=b in residue -a^{-1} mod v belongs to [d,N-1]. It rules out all x>1/(2N) precisely when b>=2d. As units a vary, these largest representatives are exactly the coprime integers in [d,N-1]; 2d-1<N because v>N/2. If a coprime b<2d exists, take x strictly between 1/(2N) and min(1/N,d/(Nb)), which makes every runner strictly safe. Finally t=1/N gives clearance at least 1/N since 2v lies strictly between N and 2N. This proves the iff on this single-doubling family, not the classification of all tight sets.

## Prime tariff

For d>=2, write P_d=product of primes p with d<=p<2d. Let V_d be the least positive v satisfying the gate, without imposing v>d. Every prime in the interval must divide v. Conversely P_d times the product of primes <=sqrt(2d-1) covers every integer in [d,2d-1]: a composite has a prime divisor <=sqrt(2d-1). Consequently
  P_d <= V_d <= P_d * exp(theta(sqrt(2d-1))),
where theta denotes Chebyshev's sum of log primes. In fact V_d is squarefree. The prime number theorem gives log V_d=theta(2d-1)-theta(d-1)+O(sqrt(d))=(1+o(1))d. The error O(sqrt(d)) here is relative to the exact theta difference, not to d itself.

**The largest displacement of a successful single-doubling petal among N<=X is asymptotic to log X.** Upper: P_d<=v<X forces d<=(1+o(1))log X. Lower: choose d=floor((1-epsilon)log X) and v=V_d, N=v+d<=X for large X. Then v>d by the lower bound on P_d. This constructs actual tight single-doubling boards by the gate proved above. It does not exclude other replacements.

## Natural density and a finite CRT compiler

For a fixed d, the gate depends only on prime divisibility for p<2d; each is an independent Bernoulli(1/p) event under uniform residues of their squarefree product. The shift v=N-d does not alter a single-gate density delta_d. Necessarily delta_d<=1/P_d. Its exact density is
 sum over prime subsets B hitting every integer k in [d,2d-1] of product_{p in B}(1/p) product_{p not in B}(1-1/p).
This is a weighted hitting-set calculation, not an independence assumption between different d. A finite-dimensional joint distribution for gates d<=D is exact by CRT on N modulo product_{p<2D}p, now retaining the distinct shifts N-d. Uniformly for positive integers N<=X, the proportion with any valid gate d>D is at most sum_{d>D} 1/P_d, since positive v divisible by P_d has at most floor(X/P_d) choices. This summable tail tends to zero exponentially in D by PNT. Thus the number of successful single doublings at N has a limiting discrete distribution; its mean equals sum delta_d by the same bound. Neither the mean nor joint density is the unrestricted tight-locus count.

Exact enumeration of optional prime subsets, forcing the primes in [d,2d), gives:
|d|V_d|delta_d|
|---:|---:|---:|
|2|6|1/6|
|3|30|1/30|
|4|70|1/70|
|5|210|1/210|
|6|462|1/462|
|7|6006|1/6006|
|8|858|1/858|
|9|14586|1/14586|
|10|277134|7/1385670|
|11|277134|37/9699690|
|12|579462|37/20281170|
|13|2897310|3/6760390|
|14|222870|1/222870|
|15|6463230|1/6463230|
|16|200360130|1/200360130|
|17|200360130|1/200360130|
|18|11785890|1/11785890|
|19|436077930|1/436077930|
|20|22951470|1/22951470|
|21|941010270|1/941010270|
|22|40463441610|1/40463441610|
|23|40463441610|1/40463441610|
|24|82686163290|1/82686163290|
|25|578803143030|1/578803143030|

Replay: for each d, enumerate subsets of primes <d, append all forced primes, test gcd(v,k)>1 for each k in [d,2d). Record minimum v and sum weights product(p-1) over absent primes, divided by the product of all primes <2d. Reduce the fraction by gcd. This is exact integer arithmetic. The dips at d=8,14,18,20 illustrate why the minimal height is not monotone even though the log-envelope is.

Prior connections: [q14 joint divisor/unit gate](https://github.com/eliottcassidy2000/each-problem/commit/dbacbb13bd6d417e9f8f2ddbcbef94f63f6836b7), [fresh-prime-power finite core](https://github.com/eliottcassidy2000/each-problem/commit/ef962961bd1bfe96cee523d3fcd1a1020b6c550e), [nonminimal GW-petal obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9b1bde3209d05fb68271282134c1f140aee7cf2b). This preserves the literal guard bank before taking an asymptotic tail.
