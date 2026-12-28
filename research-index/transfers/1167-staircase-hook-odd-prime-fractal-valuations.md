# Archive pass 1167 — exact odd-prime staircase valuation profile and Cantor equality wall

Source [Opus S173](https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd), index 903/raw 904. Its staircase hook product identity is correct. Its separate falling-factorial interpretation of the OCF is not: x^k decomposes into Σ_j S(k,j)(x)_j, so at x=2 every packing size k still contributes via j=1,2. The basis truncation does not erase higher packings; for example three disjoint directed triangles contribute 2³ at evaluation two. We extend the factorial hierarchy on its sound hook side.

## Theorem

Write f_k for the number of ordinary standard Young tableaux of staircase δ_k=(k,k−1,...,1). For each fixed odd prime p and real x>0 define

 V_p(x) = (1/2) Σ_(i∈Z) p^i ||x/p^i||² ,

where ||u|| is distance to the nearest integer. The series converges locally uniformly on positive x, is continuous, and V_p(px)=p V_p(x). Then

 v_p(f_k)=V_p(k)+O(log_p(k+1)+1),

with an absolute error constant uniformly over odd primes. For k_r/p^r→x>0,

 v_p(f_(k_r))/k_r → V_p(x)/x.

The exact lower and upper envelopes of this profile are

 1/[2(p−1)] <= V_p(x)/x <= (p+1)/[4(p−1)].

The upper envelope is attained exactly at x=(p/2)p^j (j integer). In the fundamental interval [1,p], the lower envelope is attained at x=1 and x=p−ε with ε in the base-p Cantor set of digits 0,p−1 (including endpoints). In particular

 liminf_k v_p(f_k)/k=1/[2(p−1)],
 limsup_k v_p(f_k)/k=(p+1)/[4(p−1)].

This is a logarithmically periodic, nonconstant profile, not a single linear valuation asymptotic. Contrast p=2, where all hooks are odd and v_2(f_k)=v_2((k(k+1)/2)!) is quadratic in k.

## 1. Exact finite valuation and continuous scaling

The hook lengths are 2j+1 with multiplicity k−j for 0<=j<k. Put N=k(k+1)/2. For odd q=p^a, the contribution to the valuation from divisibility by q is

 floor(N/q)−Σ_(j: q|2j+1)(k−j) = floor(w_q(w_q+1)/(2q)),

where s=k mod q and w_q=min(s,q−1−s). This is the [prior Gauss cyclotomic-wall identity](https://github.com/eliottcassidy2000/each-problem/commit/030438bd36443266697573e5d4253ac4ebd68b1c); the direct verification sums j=(q−1)/2 mod q, writes k=aq+s, and cancels the complete blocks. Now sum over q=p^a, a>=1. Let d_q=min(s,q−s), the integer lattice distance. Then w_q(w_q+1)=d_q²±d_q, with d_q/(2q)<=1/4. For q<=N, the floor error is less than1, so replacing the term by d_q²/(2q) costs at most5/4 per power. For q>N the actual summand is zero, while the tail of d_q²/(2q) is bounded by a geometric sum of k²/(2q), giving O(1). For integer k all terms i<=0 in V_p(k) vanish, and the remaining terms are exactly these lattice squares. This proves the stated error, including uniform absolute constant. Scaling x→px shifts the summation index and multiplies by p.

Thus along any sequence normalized into [1,p], the prime valuation profile is read by the entire reflected-residue bank, not by the first nonzero p-adic digit.

## 2. Sharp upper profile

On x∈[1,p] isolate the periodic part

 W(x)=(1/2)Σ_(j>=0) p^(−j)||p^j x||².

Its maximum is p/[8(p−1)], attained precisely at x half-integral because odd p fixes the half-integer fractional position in every term. The larger-scale tail is explicit:

 V_p(x)=W(x)+x²/[2(p−1)]                     if x<=p/2,
 V_p(x)=W(x)+p/2−x+x²/[2(p−1)]                if x>=p/2.

On each interval use W<=p/[8(p−1)] and divide by x. The resulting functions are convex (positive coefficient of 1/x plus linear term and constant), so their maxima occur at endpoints. At x=p/2 the upper bound is (p+1)/[4(p−1)] and is attained since p is odd. At x=1 and p the bounds are strictly lower for p>=3. Strict convexity and the equality condition at x=p/2 give the claimed unique maximizer in [1,p].

## 3. Sharp lower profile and the Cantor set

The first tail is at least x/[2(p−1)] when x>=1, as W>=0. The second tail minus x/[2(p−1)] is

 (x−p)(x−p+1)/[2(p−1)].

It is nonnegative through x=p−1, leaving only x=p−ε, 0<=ε<=1. We prove the missing estimate

 W(ε) >= g(ε):= ε(1−ε)/[2(p−1)].

Extend periodically and symmetrically. The defining functional equation is W(t)=||t||²/2+W(pt)/p. By reflection reduce t to [0,1/2], set m=floor(pt), y=pt−m. A direct numerator calculation gives

 2(p−1)[t²/2+g(y)/p−g(t)] = m(m−1+2y)/p >=0.

Iterate this subsolution inequality; the bounded remaining term divided by p^j vanishes. Thus W≥g. Equality holds iff every orbit point modulo one lies in [0,1/p]∪[1−1/p,1], since the displayed term vanishes exactly on those reflected edge intervals (including endpoint ambiguities). This is the base-p Cantor set with digits 0 and p−1, treating terminating expansions by their equivalent endpoint representation. For ε in this set W(ε)=g(ε), so it cancels the negative tail exactly. Else a positive term at some stage makes the inequality strict. The remaining endpoints x=1 and x=p−1 have integer W=0 and saturate as stated. This proves the complete equality classification.

Choose k=p^a for the lower subsequence and k nearest to p^(a+1)/2 for the upper; continuity and the O(log k) floor error show both limits are attained by integer staircases.

## Replay

Independent direct Legendre factorial valuation minus the accumulated odd double-factorial valuations agrees with the reflected-residue exact formula for 30,000 (k,p) pairs, k=1..5000 and p=3,5,7,11,13,17. The displayed finite normalized extrema are not asserted to be the exact asymptotic bounds at finite k; the floor error is essential:
[
  {
    "p": 3,
    "checks": 5000,
    "maxError": 12.249999993978918,
    "minNorm": 0.24419297200714712,
    "maxNorm": 0.49878048780487805,
    "lower": 0.25,
    "upper": 0.5
  },
  {
    "p": 5,
    "checks": 5000,
    "maxError": 8.49999999898472,
    "minNorm": 0.12285387256772225,
    "maxNorm": 0.3725992317541613,
    "lower": 0.125,
    "upper": 0.375
  },
  {
    "p": 7,
    "checks": 5000,
    "maxError": 6.833333330048902,
    "minNorm": 0.08135109419600381,
    "maxNorm": 0.33,
    "lower": 0.08333333333333333,
    "upper": 0.3333333333333333
  },
  {
    "p": 11,
    "checks": 5000,
    "maxError": 5.799999996820702,
    "minNorm": 0.0475020475020475,
    "maxNorm": 0.21382567625590382,
    "lower": 0.05,
    "upper": 0.3
  },
  {
    "p": 13,
    "checks": 5000,
    "maxError": 5.5416666642319115,
    "minNorm": 0.04017638412542871,
    "maxNorm": 0.2896174863387978,
    "lower": 0.041666666666666664,
    "upper": 0.2916666666666667
  },
  {
    "p": 17,
    "checks": 5000,
    "maxError": 5.031249999570093,
    "minNorm": 0.03059685412626589,
    "maxNorm": 0.28094462540716614,
    "lower": 0.03125,
    "upper": 0.28125
  }
]

A grid of 40,001 samples on each fundamental interval for the continuous profile, with the two tails truncated geometrically, independently yields the stated extrema and ratio:
[
  {
    "p": 3,
    "lo": [
      0.2499999997849021,
      3
    ],
    "hi": [
      0.499999999880501,
      1.5
    ],
    "minConj": 0.25,
    "ratio": 2.000000001242787
  },
  {
    "p": 5,
    "lo": [
      0.12499999999999342,
      4.9936
    ],
    "hi": [
      0.37499999999999645,
      2.5
    ],
    "minConj": 0.125,
    "ratio": 3.0000000000001297
  },
  {
    "p": 7,
    "lo": [
      0.08333333333333327,
      6.1225
    ],
    "hi": [
      0.3332866088437494,
      3.50005
    ],
    "minConj": 0.08333333333333333,
    "ratio": 3.9994393061249953
  },
  {
    "p": 11,
    "lo": [
      0.049999999999999996,
      11
    ],
    "hi": [
      0.29999999999999993,
      5.5
    ],
    "minConj": 0.05,
    "ratio": 5.999999999999999
  },
  {
    "p": 13,
    "lo": [
      0.04166666666666666,
      1
    ],
    "hi": [
      0.2916335228629643,
      6.4999
    ],
    "minConj": 0.041666666666666664,
    "ratio": 6.999204548711145
  },
  {
    "p": 17,
    "lo": [
      0.031249999999999993,
      17
    ],
    "hi": [
      0.2812499999999998,
      8.5
    ],
    "minConj": 0.03125,
    "ratio": 8.999999999999995
  }
]

Exact replay recurrence: maintain d_k=v_p((2k−1)!!)=d_(k−1)+v_p(2k−1), H_k=H_(k−1)+d_k. Direct answer is Σ_{a>=1} floor(N/p^a)−H_k. Compare integer reflected wall formula over p^a<=N. For the profile use the exact lattice distances at integer k or the locally uniformly converging series for real x. No general prime distribution or Fermat-prime claim is inferred.

Three fresh archive lenses: [Takagi entropy of optimal tree allocations](https://github.com/eliottcassidy2000/math/commit/edde51afe5deb7563176b9ed1038be41e095a6cc) gives another scale-covariant continuous series; [odd/even Takagi maxima and Cantor maximizers](https://github.com/eliottcassidy2000/math/commit/66344b768ad025f56ee98ffa4a796ca67bc062a8) uses a different (piecewise-linear entropy) profile but motivates identifying every equality address; [Takagi-edge safe offset recursion](https://github.com/eliottcassidy2000/math/commit/dd35b45de0f9db7922cc19a5945c63acb212f54c) distinguishes physical marked residues from arbitrary filters. The previous [staircase evacuation correction](https://github.com/eliottcassidy2000/each-problem/commit/c142859b2f269e1896c4229144ed9f0eeb3a01f4) distinguishes the 2-core's exact zero from rich odd-prime structure; here the odd prime exponent is linear but oscillatory and the Cantor set fixes the minimum, not the maximum. Next: quantify how many primes disappear from the odd staircase hook quotient near its reflected wall, or higher moments of the nonconstant valuation profile.
