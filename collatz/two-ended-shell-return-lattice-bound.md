# A two-ended Collatz shell return forces the drift count

For the shortcut map take a length-L segment with x_0,x_L both in the same positive interval [A,A+W], A≥1. No restriction on the intermediate heights. Put alpha=log 2/log 3 and gamma=exp(log 2 log(3/2)/log 3). If s denotes its number of odd updates, then
```
−log(1+W/(A+1))−C gamma^L/(A+1)
 ≤ (s−alpha L)log 3 ≤ log(1+W/(A+1)).
```
Thus the two physical endpoint marks, rather than an assumed parity distribution among selected visits, force the thin-shell drift count. In particular if the displayed interval misses all values (integer−alpha L)log 3 there are no such returns.

Proof: use U_i=x_i+1. An odd step gives U_(i+1)=(3/2)U_i exactly; an even gives U_(i+1)=(U_i+1)/2. Every step has U_(i+1) between U_i/2 and (3/2)U_i. The two endpoints therefore give U_i≥(A+1)max(2^(−i),(3/2)^(−(L−i))). The positive additive error in the log telescoping is a sum over even steps of log(1+1/U_i). Its upper bound is (A+1)^−1 times the sum over i of min(2^i,(3/2)^(L−i)). The two branches meet at i=L log(3/2)/log 3; summing the two geometric slopes proves the gamma^L bound. The endpoint log ratio is in ±log(1+W/(A+1)).

## Counting the actual starts in a dyadic-width shell

Take L=ceil(log₂(W+1)), W≥2, A≥W. Then 2^L>W, and the true parity prefix identifies the start modulo 2^L, hence is injective on the interval. Since gamma^L=O(W^log_2(gamma))=o(W), the allowed odd counts lie within a fixed O(1) of alpha L. Stirling's formula for these O(1) binomial layers gives at most
```
C W^H2(alpha) / sqrt(log W)
```
distinct starts whose length-L endpoint is also inside the same shell. If the segment words avoid 111, the [exact renewal count bound](https://github.com/eliottcassidy2000/each-problem/commit/f2b7bf1bbc77745ce1220af10324f0bd0b947e98) gives the stronger C W^h/sqrt(log W), with h≈0.359194. These are fixed-lag bounds. They do not bound arbitrary shell visits when the matching partner is not retained or returns occur at unrelated lags, and do not prove convergence.

The exact cellwise bounds of the Farey decomposition, the witness-denominator lever, and the distinction between the fixed-origin and max-gap read are analogous: retain the two actual boundary records before applying a scalar estimate, rather than assuming the same information is present in a marginal sample.
