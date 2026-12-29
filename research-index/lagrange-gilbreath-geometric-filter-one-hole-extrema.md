# One skipped block finds the sharp filter extrema on a geometric prime host

This extends the [geometric threshold for filters with nonnegative real roots](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath-prime-clusters-sharp-geometric-filter-threshold.md) to arbitrary real coefficient lists and a finite host.

Fix R>1, K>=d+1, and a filter whose coefficients, from newest datum to oldest, are a_0,...,a_d. On any choice 0<=i_0<...<i_d<K, normalize its value by R^i_d. Set P_j=sum_(h=0)^j a_h R^(-h), and u=R^(-(K-d-1)). Then the exact minimum and maximum are

    u P_d + (1-u) min_(0<=j<=d) P_j,
    u P_d + (1-u) max_(0<=j<=d) P_j.

For a bank of filters read on the same ordered subtuple, the convex hull of the vector of normalized responses consists exactly of the convex hull of the d+1 corresponding prefix vectors u P_d+(1-u)P_j. In particular any linear inequality across those responses has a sharp one-hole test. This does not assert that all points in the hull occur.

Proof. Reverse the indices and set t_h=R^(i_(d-h)-i_d+h), so 1=t_0>=t_1>=...>=t_d>=u. The normalized response is sum_h a_h R^(-h)t_h. If u<1, put y_h=(t_h-u)/(1-u), y_(d+1)=0. Then w_j=y_j-y_(j+1)>=0, sum_j w_j=1, and summation by parts gives the claimed convex combination. Each vertex is realized: for j<d choose the d+1 positions whose descending distances from the rightmost position K-1 are h up to h=j and h+K-d-1 thereafter. This inserts all the omitted slots into one gap. For j=d use consecutive exponent slots. If K=d+1 then u=1 and there is only the consecutive chart. The proof is valid simultaneously for every filter, since the coefficients w_j use only the selected positions.

In the unbounded host the sharp positivity test is P_j>=0 for every j. For instance a=(1,2,-8,5) has P_d=7/27 at R=3/2, so the no-skip check is positive, but K=5 gives exact minimum -19/81. This is the prime-location filter (T-1)(T^2+3T-5), or T^2+3T-5 on ordinary half-gaps up to the factor 2. At R=2, the same filter has every prefix nonnegative, P_d=5/8, and an exact positive minimum (5/8)2^(-(K-4)).

## Transfer to consecutive primes

For rational R=A/B>1, use shifts h_i=1+D A^i B^(K-1-i), where D is divisible by the primes <=K and by any prescribed positive modulus 2Q. These are increasing integer shifts in one residue class modulo 2Q and are admissible: at small primes they miss zero, and at a prime >K the tuple cannot fill all classes. Take K large enough for Theorem 1 of [Banks–Freiberg–Turnage-Butterbaugh](https://arxiv.org/pdf/1311.7003#page=2) with the desired block length and common slope 2Q. All shifts are coprime to that slope. One selected subtuple then recurs infinitely often as genuinely consecutive primes. Filters with sum of coefficients zero kill the common translation and evaluate with the positive scalar D B^(K-1) multiplying the geometric model. To apply a signed formula after an absolute-difference fold, include the needed lower-depth orientation inequalities in the same bank; signs of the deeper folds cannot be assumed. This transfers strict or weak inequalities that pass the host test, not the extremizers themselves: the prime theorem does not pick the worst subtuple. Neither the leftmost prime-2 wall nor uniform exclusions at physical scale follow.

## Replay and archive links

An exact BigInt replay enumerated every eligible subset on 6,480 signed coefficient/host combinations, with 2<=K<=10, all 1<=d<K, rational bases A/B with 1<=B<=3 and B+1<=A<=B+4, and 12 signed coefficient lists per choice. It compared both extrema against the d+1 one-hole charts by scaling all normalized responses by A^(K-1).

The [polynomial-span host's hyperplane method](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/littlewood-gilbreath-polynomial-span-divisibility-hosts.md) avoids isolated bad equalities but discards the sign. The [valuation staircase](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath-consecutive-prime-patches-positive-distinct-exact-valuations.md) uses the first nonzero coefficient instead, a different endpoint read. The nonnegative-root threshold above is the sign-restricted special case of the prefix chart.