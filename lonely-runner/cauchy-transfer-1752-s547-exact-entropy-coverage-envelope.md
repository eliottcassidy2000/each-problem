# Transfer 1752/5412 — S547: entropy threshold is in the wrong direction

Actual [S547](https://github.com/eliottcassidy2000/math/commit/1d1e3f55a1c416805e0bdf16a87a1e3fc0a18d41) claims H≥log(n−2) is a necessary loneliness-entropy threshold. On the archive's own equally spaced section observer, the opposite is true for open lonely phases. The exact marked coverage entropy envelope follows by discrete extremization.

Let m=n−1 chips distributed among n sections, counts c_i∈N with total m. Shannon entropy H=log m−(1/m)Σ c_i log c_i, where 0 log 0=0. Let K=c_0+c_(n−1) be the two danger-section mass count; in open cells K=0 iff lonely. For m>=3 the absolute maximum entropy is log m, attained when m sites hold 1 each. For K=0, there are only n−2=m−1 allowed sections. The maximum is attained by one double occupancy and m−2 singleton occupancies, giving
    H_lonely,max = log m − 2 log 2/m < log(m−1)=log(n−2).
Strictness follows because uniform weights on m−1 sites cannot be realized by m indivisible chips (m>=3). The minimum lonely entropy is 0 (all chips in one safe section). Thus a section entropy at least log(n−2) actually *rules out* open loneliness, rather than being necessary or a witness. For m=2 the lonely maximum equals log1=0. Closed wall witnesses may have a chip on the last sector's safe threshold endpoint, so the uncorrected half-open occupancy does not detect them, as in the AP.

The same discrete balancing gives the sharp lonely maximum of every positive-order Rényi entropy:
    H_q,max = [log(2^q+m−2)−q log m]/(1−q)
for q>0, q≠1. It is strictly below log(m−1) for every q>0 (uniformity again necessary for equality). Support entropy q=0 is exactly log(m−1) at maximum. For positive q, the balanced occupancy vector maximizes entropy by majorization (strict concavity or convexity of the power sum as appropriate).

## Full coverage envelope
For integers b≥1, N≥0 define
    F(N,b)=(b−r) q log q + r(q+1)log(q+1),  q=floor(N/b), r=N mod b.
Among N chips on b sites the sum Σ c log c is minimized at balanced counts and maximized at one nonzero count. Fixing K and distributing the two danger sections and m−1 safe sections separately yields
    H_max(K)=log m−[F(K,2)+F(m−K,m−1)]/m,
    H_min(K)=log m−[K log K+(m−K)log(m−K)]/m.
All extrema are attained by literal section configurations. The min formula is the binary entropy of K/m. For K=1,2 every chip can occupy a different site, so H_max(K)=log m. Hence maximal possible entropy always certifies the presence of at least one dangerous chip! For large K the danger bin balancing charges an explicit entropy deficit, but neither low nor high unmarked entropy determines K=0.

These extrema are also realized at strict times on a SINGLE primitive speed bank, using the [S539 CRT universal assignment construction](https://github.com/eliottcassidy2000/each-problem/commit/0f2b3e90de17ac58251c8dc3f1957cc0c002c317). So they are not merely abstract distributions outside the physical phase model. Moreover, for any sorted occupancy with at least two zeros and one positive count, permute the marks to put both zeros in the danger sectors, or one positive count there. Every symmetric entropy (indeed the entire sorted occupancy) is unchanged, while loneliness differs. A p-adic digit entropy chain can retain a marked conditional branch mass, but the unmarked chain entropy sum is still Shannon entropy and cannot recover that mark.

Three archive lenses: [literal full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [partial cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431). Peer bridge: [Erdős's physical rank-plane star ledger](https://github.com/eliottcassidy2000/each-problem/commit/cae09abecad0de92297b0929218cb9d1c1245fe1) retains which danger pairs occur with a marked center absent; unmarked entropy cannot substitute for that conditional event. This refutes the proposed entropy direction, not LRC.
