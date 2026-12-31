# Harmonic gcd-tail upgrade of the almost-lonely theorem (S553o)

Source [oracle:2026-06-01:S553o](https://github.com/eliottcassidy2000/math/commit/a8562d3b78f290de931577c5974dd07aac20b163), HYP-2058. Its first moment gives at most one near runner at h=1/n. We obtain a larger *explicit* threshold from marked high-occupancy sets, keeping the first-moment argument rigorous and without an independence assumption.

Let V be m>=2 nonzero integer speeds. Put C_h(t)=#{v:||v t||<h} for 0<h<=1/2. For every j=1,...,m define

    b_j = min_{A subset V, |A|=j} max_{v in A}|v| / gcd_{v in A}|v|.

This is an integer, invariant under common scaling. The speed bank is indexed if some speeds repeat. Set B_k = sum_{j=k+2}^m 1/b_j (empty sum zero), for 0<=k<m.

## Theorem

For every h below

    h_k* = (k+1)/(2(m-B_k)),

the set of times with C_h(t)<=k has positive measure, with lower bound

    P(C_h<=k) >= 1 - 2h(m-B_k)/(k+1).

At h=h_k* there still exists a closed witness with at most k speeds strictly inside the forbidden arc. Since b_j>=1, h_k*<=1/2; no assumption about distinctness is necessary.

In particular for m>=3, k=1, the threshold h_1*=1/(m-B_1) is strictly greater than 1/m, hence strictly larger than the source's 1/(m+1). Even leaving one speed unspecified, we can exceed the natural threshold for the remaining m-1 moving speeds, with no previous LRC result.

## Proof

Each speed's hazard measure is 2h, hence E C_h=2mh. For a minimizing j-subbank A with gcd g and largest absolute speed w, all j speeds are simultaneously near in each interval |t-a/g|<h/w, a=0,...,g-1 on the circle. Distinct such intervals are disjoint up to endpoints, since 2h/w<=1/g. Thus

    P(C_h>=j)>=2hg/w=2h/b_j.

The layer-cake identity gives
E C_h = E[min(C_h,k+1)] + sum_{j=k+2}^m P(C_h>=j)
      >= (k+1) P(C_h>k) + 2h B_k.

Rearrangement proves the mass bound. No double-counting of interval overlaps between different minimizing subbanks occurs: each contributes to a different occupation layer. To reach h=h_k*, take any increasing sequence h_i<h_k* and witness times t_i. By compactness of the circle and finiteness of the possible sets of m-k safe speed indices, a subsequence has a common safe-index set and converges to t*. Each distance is continuous, so those m-k constraints remain at least h_k* at t*. This proves the closed endpoint.

## Literal finite compiler

One need not enumerate all subsets. For each divisor g of any speed, take the j smallest absolute speeds divisible by g, if available, and let w be their largest. Then minimize w/g over all these trials. Any j-set's gcd occurs in this scan and its w cannot beat the j-th smallest multiple. Conversely the gcd of a trial may exceed g, in which case the actual normalized maximum is even smaller. Therefore the minima agree. This is a finite divisor-bank evaluation.

For the AP {1,...,m}, b_j=j: observing that j distinct positive integer multiples of their gcd have normalized maximum >=j, and the first j speeds attain equality. Hence B_k=H_m-H_(k+1) exactly. With n=14, m=13, k=1, the threshold is 1/(13-H_13+H_2), strictly larger than 1/13. It is an at-most-one-near theorem only. For k=0 the same argument improves the naive union-bound threshold but generally falls short of the full LRC target 1/(m+1).

Archive correction: at n=14 the actual mean C=26/14=13/7, not 12/7 as claimed in the source's prose. A counterexample means at least ONE residue class blocked at every time, not every class blocked simultaneously. The AP strict-safe set can have zero measure but its closed witness is a primitive n-tick.

Three archive lenses: [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [literal triple moment dual](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The peer's moment LP gives optimal bounds when actual moments are known; this recovers a separate physical occupation-tail certificate by exact rational common-zero neighborhoods. LRC(14) does not follow.
