# Pooled physical flip shells reconstruct the original score sequence

Let n≥2, M=binom(n,2), and h_s be the number of vertices of outdegree s in a labeled tournament. For an exact r-arc flip shell, pool the scores of every vertex in every resulting board, keeping physical multiplicities but discarding the grouping by board and all vertex labels. Let g^(r)_s be the pooled histogram. Then:

- One physical-flip shell alone determines h at every n≥2 except n=4. At n=4 the source-over-triangle and sink-under-triangle tie, and are the only tied distinct score sequences.
- The two-flip shell alone determines h at every n≥3.
- Any two consecutive shell radii together determine h, for all n≥2.

This is not a result about simple class neighbors with multiplicities discarded. It complements the [order-eight metagraph census](https://github.com/eliottcassidy2000/each-problem/commit/57281259feec631dd079c61a3bcc5bc2804ea855), where the dynamic observer retains much more than this pooled marginal.

## Exact transform

Let K_j^(d)(s)=[z^j](1−z)^s(1+z)^(d−s), d=n−1. This basis is the elementary symmetric functions in the d signs at a vertex (sign −1 on outgoing arcs). For every j∈[0,d],
```
Σ_s g^(r)_s K_j^(d)(s) = K_r^(M)(j) · Σ_s h_s K_j^(d)(s).
```
Each fixed j-star-edge monomial sees a sign (−1)^|R∩J| on flipping the r-edge set R; summing R gives the eigenvalue. The polynomials K_j^(d)(s) have degree j with leading coefficient (−2)^j/j!, hence their moments determine the histogram on s=0,…,d.

For r=1, the eigenvalue M−2j vanishes only when n=4 and j=3 within this range for n≥2. At n=4, exhaustive enumeration of the 64 boards confirms the only collision has histograms (1,0,3,0) and (0,3,0,1); their difference is the degree-three right kernel vector. For r=2 the eigenvalue is ((M−2j)²−M)/2. At n=3,4,5 the integer M is not square; for n≥6 the minimum M−2(n−1)=(n−1)(n−4)/2 exceeds sqrt(M), ruling out a zero. For consecutive radii use (r+1)K_(r+1)=(M−2j)K_r−(M−r+1)K_(r−1), obtained by differentiating the generating polynomial. Two consecutive zeros propagate down to K₀=1, contradiction. For each moment at least one of the two shell reads can therefore be divided by a nonzero eigenvalue.

Exact control: all 33,866 labeled boards at n=2,…,6 were checked for collisions under the one-flip pool via the literal incident-arc counts. The pool cell numbers are 1,2,3,9,22, with the stated sole collision. The general transform and inversion are algebraic, not extrapolated from the census. No claim about reconstructing the tournament itself or about Chan–Pak.
