# Guarded SCC entrance ladder (Cauchy transfer 1563)

Source [Kind-Pasteur May30 S2](https://github.com/eliottcassidy2000/math/commit/f24c5853162bd145f8d47f53eae742aabca6b3bb) closes the half-line pairing layer in Lean, and identifies top good-cut bucket with strong connectivity. Extend the [previous first-hit clock](https://github.com/eliottcassidy2000/each-problem/commit/d9e9c3a300daa73910ee0b0e255526bf18aee754) to a full fixed-end-guard hierarchy. This uses named strong-component blocks, not only the scalar good-cut count.

## Theorem

For each fixed integer k≥3, run the fair stationary fixed-Hamilton-spine independent rate-one chord-flip process on n vertices, with n→∞. Define T_k to be the first time there is a missing cut but **no** missing cut of index 1,…,k−1 or n−k+1,…,n−1. Equivalently the tournament is nonstrong and both its first and last SCC contain at least k vertices. Put

    b=k(n−k)−1,
    q_k=Pr(a uniform k-site fixed-spine chart is strong),
    r_k=q_k b 2^−b.

Then

    2r_k T_k => Exp(1),     E T_k ~ 1/(2r_k).

In discrete chord steps the mean is multiplied by M=binom(n−1,2), and the limit scale is divided by M. k=1 is the preceding theorem (q_1=1). The k=2 gate equals the k=3 gate exactly, since SCC size 2 cannot occur. Every k≥3 has q_k>0 by flipping the full-span chord. Consequently consecutive guards k,k+1 for fixed k≥3 increase the mean by an asymptotic factor
(q_k/q_{k+1}) · (b_k/b_{k+1}) · 2^(n−2k−1).
It is an exponential ladder with a genuine duplicated rung at 2; it is not an assertion about deterministic Collatz.

## Named mark and exact finite entrance rate

Consider cut k as a proxy target: all b cross chords down AND the induced first k-site block strong. These requirements depend on disjoint bit sets. Write m_k=binom(k−1,2), C_k the number of strong charts (thus q_k=C_k/2^m_k); E_k the number of unordered one-bit cube edges between strong and nonstrong internal k-site charts. The exact stationary entrance intensity into this proxy is

    lambda_k = 2^−b (b q_k + E_k/2^m_k) = r_k(1+O_k(1/n)).

The first summand is entry across a crossing chord (one up bit down, internal mark already true); the second is entry across an internal boundary edge while all crossing bits are down. The latter has exactly one orientation entering, so the source archive's paired half-line accounting cannot double it. The opposite proxy at cut n−k is defined symmetrically.

Literal census (k,m_k,C_k,E_k):
    1, 0, 1, 0
    2, 0, 0, 0
    3, 1, 1, 1
    4, 3, 5, 5
    5, 6, 50, 38
    6, 10, 903, 462
    7, 15, 30773, 9765
These numbers follow by OR of selected interval masks and counting directed half-lines from full support to nonfull support (each unordered boundary edge counted once). The strong-chart counts also match the [archived interval gas](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-349-good-cut-interval-union-recurrence.md). No program output is used as a proof of the limit.

## Poisson first-entrance blocks

Use L=b² observation time. Let N count entrances into either proxy during a stationary block. Then E N=2L lambda_k. Given a named proxy entrance (whether caused by the crossing or internal clock) all its crossing bits are down, and all variables not used by that proxy retain their independent fair law. For the same proxy, a later entrance can be caused only by a crossing entrance, or an internal flip when all crossing bits are down. Their conditional expected counts over L are bounded respectively by

    integral_0^L b p(t)(1−p(t))^(b−1) dt = O(1/b)+o(1),
    m_k integral_0^L (1−p(t))^b dt = O_k(1/b)+o(1),

where p(t)=(1−exp(−2t))/2. On t≤1 substitute p with dt≤exp(2) dp; on t≥1 use (1−p)≤(1+exp(−2))/2<1. These estimates hold for any internal state at the entrance.

The opposite proxy uses at most k² of the same bits (only the common cross-chord rectangle), so its marginal initial law under this entrance conditioning has density at most 2^(k²) relative to stationarity, and the bound persists under the semigroup. Its expected later entrances over L are therefore O_k(L lambda_k)=o(1). A simultaneous entrance can only occur through one of the k² shared crossing clocks; its rate is at most k² 2^(−(2b−k²)), since all bits in the union except the shared flipping bit must be down immediately before the event, and that shared bit must be up. Internal marks can only reduce this rate.

The second factorial moment bound from ordered entrance pairs is now E[N(N−1)]=o(L lambda_k). As in the previous clock, the probability of at least one entrance is E N(1+o(1)). A proxy already true at block start adds at most 2q_k 2^−b=o(Lr_k). Thus the proxy-hit chance over a stationary block is 2Lr_k(1+o(1)).

## Replacing the proxies with the literal guarded event

If the guarded event occurs but neither proxy is true, some interior cut i with k+1≤i≤n−k−1 must be missing. Its b_i=i(n−i)−1 is at least b+(n−2k−1). By summing stationary masses and entrance rates its probability of occurring somewhere in a length-L block is at most

    Σ_i (1+L b_i)2^−b_i = o(Lr_k).

Conversely a true proxy can fail the guarded event only if some small cut at the opposite end is missing. Indeed its own first k-block strong guarantees its own k−1 internal cuts crossed. For opposite cut n−j with 1≤j<k, their joint all-down crossing event requires b+b_j−kj down bits, where b_j=j(n−j)−1. This is at least b+n−1−k−1 for sufficiently large n, since j fixed and ≥1. (More explicitly b_j−kj=j(n−j−k)−1≥n−k−2 for n≥3k.) Summing the analogous mass-plus-entrance bound over finitely many j gives o(Lr_k). The symmetric case is identical. Hence the actual guarded hit probability over a stationary block is also 2Lr_k(1+o(1)).

In gaps of length b, the total variation mixing bound for all M cube bits is M exp(−2b)/2=o(Lr_k), uniformly over the incoming state, and gap length / observation length is 1/b. Multiplication of conditional survival bounds yields the exponential limit on the observation blocks. Ignoring intervening gaps costs o(1): the guarded set is a subset of the event that some cut k≤i≤n−k is missing. The total stationary entrance rate of the latter union is bounded by Σ_i b_i2^−b_i=O_k(r_k), its stationary mass by O_k(r_k/b). Over the skipped gaps and the partial last block this gives the same negligible probabilities as before. The uniform postgap hazard also proves uniform integrability and the mean limit. Poissonization gives the discrete limit and mean exactly as in the predecessor.

## Replay

```python
for k in range(1,8):
    intervals=[((1<<(j-i))-1)<<i for i in range(k) for j in range(i+2,k)]
    m=len(intervals); size=1<<m; union=[0]*size
    for x in range(1,size):
        bit=x&-x
        union[x]=union[x^bit]|intervals[bit.bit_length()-1]
    good=[x==(1<<(k-1))-1 for x in union]
    C=sum(good)
    E=sum(not good[x^(1<<i)] for x in range(size) if good[x] for i in range(m))
    print(k,m,C,E)
```

Archive cross-links: [fixed-point-free bucket pairing S2](https://github.com/eliottcassidy2000/math/commit/f24c5853162bd145f8d47f53eae742aabca6b3bb), [concrete SCC interpretation THM-354](https://github.com/eliottcassidy2000/math/commit/72ad863722ff2c94ff0c652e35f1e3930d77b083), [support-distance and paired component moment ledger](https://github.com/eliottcassidy2000/each-problem/commit/ccd8619b1f3ddaa845dd49257dbf8ebfacbd4dfa). Peer [transition gas](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4) enumerates upward transitions for each named component size; our entrance intensity charges the actual internal repair as a lower-order term. Extending k with n, particularly toward balanced cuts where shared bits are no longer O(1), is a distinct open regime.
