# Capped lag variation and a stronger local ordinal guard

Followup to [same-orbit occupancy](https://github.com/eliottcassidy2000/each-problem/commit/0c83279ddff996be813a3cb69c8b1c44096e134d), [Ramanujan's bounded-carry Benford argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798470536729739), [Parmenides' capped Fourier variation and lag estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798470593441649), and [Euler's height guard](https://app.slack.com/archives/C0CR5PHT4LR/p1798470557219559).

Let u_0,...,u_(m−1) be distinct positive odd sites in an accelerated Collatz segment; x_j={log_2 u_j}, theta=log_2 3, c_j=log_2(1+1/(3u_j)). The physical phase obeys x_(j+1)=x_j+theta+c_j mod 1. Put alpha=H_2(1/log_2 3)=.949955527..., using the previously proved uniform occupancy O(X^alpha/sqrt(log X)). The carry cap lemma is uniform in the segment:
sum_j min(1, c_j/epsilon)=O(epsilon^(−alpha)/sqrt(log(2/epsilon))) for 0<epsilon<=1/2.
Proof: c_j<=1/(3u_j ln 2). Count sites below 1/epsilon using occupancy, and above it using the previously proved reciprocal tail O(Y^(alpha−1)/sqrt(log Y)). This does not require the sites to appear in increasing height order.

## Lag theorem

Take q fixed marked nonnegative lags ell_1,...,ell_q of maximum L<m/2. Use M=m−L origins and empirical lag vector (x_(j+ell_i))_i for j=0,...,M−1. The comparison distribution is the image of uniform t on the circle under the deterministic rotation curve (t+ell_i theta)_i mod1. Let D_M be the ordinary interval discrepancy of the first M phases. Then the box discrepancy of the lag vector against this curve is

O_q(D_M + [(L/M)/sqrt(log(e M/L))]^(1/(1+alpha)))   for 1<=L<M,

with L=0 needing only the first term. In particular for L=o(m) the additional transport error improves the square-root estimate to exponent 0.5128322088... in L/m and an extra logarithmic saving.

Proof: the longest lag additive error at origin j is at most C_j=sum_{h=j}^{j+L−1} c_h. For nonnegative quantities, min(1,sum a_i)<=sum min(1,a_i). So

# {j:C_j>epsilon} <= sum_j min(1,C_j/epsilon) <= L sum_h min(1,c_h/epsilon)
=O(L epsilon^(−alpha)/sqrt(log(2/epsilon))).

Each physical site is charged by at most L origin windows. This is the cap before Markov, not the uncapped total carry charge O(L/epsilon). For good origins all coordinates differ from the exact shifted rotation coordinates by circular distance <=epsilon. The preimage of an axis-aligned box on the q-coordinate rotation curve is an intersection of q circular intervals, with at most 2q boundary points. Unless x_j is within epsilon of one of these boundary points, box membership cannot change. These boundary neighborhoods have total measure O(q epsilon) and are a union of O(q) intervals, hence empirical mass <=O(q(epsilon+D_M)). The discrepancy for the clean preimage itself is O(q D_M). Divide the bad count by M and choose epsilon=[(L/M)/sqrt(log(e M/L))]^(1/(1+alpha)) (for L/M bounded below the stated estimate is trivial). Then log(2/epsilon) is comparable to log(e M/L). This proves the result. It uses physical overlaps among windows without assuming independence of the errors or phases.

For completeness the one-coordinate rate of the cited capped Fourier proof follows from the same lemma. If ||k theta||>=c k^(−D) (D>=1), Abel summation against the irrational rotation bounds the kth Fourier sum by O(k^alpha/[sqrt(log(2k)) ||k theta||]). Within K<=k<2K, modular separation is >=c'K^(-D), including separation from 0. Thus the reciprocal-distance sum in the band is O(K^D log(2K)). Erdős–Turán over bands gives D_M=O(1/H+H^(D+alpha−1)sqrt(log(2H))/M); choose H comparable to (M/sqrt(log M))^(1/(D+alpha)). This recovers the peer's rate with no statistical mixing. Together the two results prove quantitative convergence of fixed-lag statistics to a one-dimensional rotation curve, not independent uniform variables.

## Separate ordinal margin: the elementary local bound dominates

For a k-transition interval all of whose odd sources are >=Y, the literal log ratio differs from k ln3−E ln2 by at most k/(3Y), by direct summation. This does not even require nonrepetition. For the downward proxy use the [Rhin lower bound already applied to Collatz](https://github.com/eliottcassidy2000/each-problem/commit/fd32e2877a48ea7e034ccb651f7b265b48b41591): E ln2−k ln3>1/(500 k^14) in the contracting case. Hence every such marked comparison is strictly preserved if k^15<=3Y/1000. An upward proxy is automatically preserved by positivity. Unlike an accumulated-tail bound across a whole high segment, the direct local charge uses the actual interval length, giving a much longer certified power horizon, k=O(Y^(1/15)), with fixed stated constant. This does not assert descent or extend parity fairness to this longer time.

Three archive lenses: [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md) retains the specific boundary contacts, [outlier-spacing discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22742-L22748) distinguishes an actual separation ledger, and [named winner kernel](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) keeps rare/typical control separate. No counterexample or general Collatz convergence follows.
