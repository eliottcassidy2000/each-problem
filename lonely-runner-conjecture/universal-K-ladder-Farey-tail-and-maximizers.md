# Universal K-ladder, exact Farey tail and rigidity

[Archived S128c86](https://github.com/eliottcassidy2000/math/commit/5c256b0e44e698bd8914f0549fa1bd4a85b3158a) records finite tests and asks for all-N universality of K_c(N)={1,...,N-1,cN}. Here is a Farey-cell proof, with a stronger exact marked phase distribution. This does not assert priority over every earlier AP-plus-one result, and does not settle the general near-floor spectrum.

For integers N>=2, c>=1 set M=max_t min_{v in K_c(N)} ||vt||. Then
```
M = c/(cN+1).
```
For c>=2, exactly two maximizers mod 1: t=c/(cN+1) and 1-t. For c=1 the maximizers are a/(N+1) with gcd(a,N+1)=1 (the usual AP).

## Farey chart
Let a/b < t < a'/d be adjacent fractions of Farey order N-1, so ba'-ad=1, b+d>=N. The minimum for the base {1,...,N-1} is exactly min(bt-a,a'-dt). To see this, fix k<=N-1 and an integer r. Express (r,k)=u(a,b)+v(a',d) in the unimodular basis. A fraction r/k strictly inside the cell would need positive u,v, forcing k>=b+d>=N. Otherwise the two coefficients have opposite signs or one is zero; as bt-a>0 and dt-a'<0, the absolute linear combination is at least the smaller of the two positive errors. Conversely b,d are allowed, establishing equality. A Farey endpoint has base minimum zero. The maximum of this piecewise-linear tent is 1/(b+d), at the mediant.

For a threshold delta>1/(N+1), only cells with b+d=N can contribute. Their mediants are the reduced fractions h/N. Each h has one such cell and its left and right denominators b,d are positive with b+d=N, b*h congruent to 1 mod N. Write t=h/N+x. The base constraints are exactly
```
-(1/N-delta)/b <= x <= (1/N-delta)/d.
```
Since cN*h/N is integral, the added speed contributes ||cN x||, at most cN|x| <= c(1-N delta). Thus feasibility above the floor forces delta<=c/(cN+1). At the proposed maximizing t=c/(cN+1), every base residue jt lies between t and 1-t, and cN t=c-t. This is a witness for all N,c. For c>1 equality requires |x| to attain the looser endpoint with b=1 or d=1, so the cell is adjacent to 0/1 or 1/1 and the maximizers are exactly the stated two. For c=1 one can use Farey order N directly to characterize the AP maximizers.

## Exact phase mass above the conventional floor
For 1/(N+1)<delta<=1/N, put L_delta(w)=length of {0<=z<=w: ||z||>=delta}. For w>=0, writing w=j+r, 0<=r<1, gives
```
L_delta(w)=j(1-2 delta)+max(0,min(r,1-delta)-delta).
```
The denominator b runs through the units modulo N exactly once as h/N varies, and d=N-b runs over the same units. By taking z=cN|x| on each side of each mediant we obtain the exact formula
```
measure{t: min_{v in K_c(N)} ||vt||>=delta}
 = 2/(cN) sum_{1<=b<N, gcd(b,N)=1} L_delta(c(1-N delta)/b).
```
For delta>1/N it is zero. This is a physical phase distribution, not just the maximum.

In particular for N>=3 and max(1/(N+1),c/(cN+2))<delta<=c/(cN+1), only denominator b=1 can contribute. The maximum argument gives c(1-N delta)<2 delta; more precisely it is <1-delta, because c/(cN+2)>=(c-1)/(cN-1) for N>=3. Hence the tail is exactly
```
2[c-(cN+1)delta]/(cN).
```
The two intervals are [delta,(c-delta)/(cN)] and its reflection. This makes two archival gap numbers literal readouts of a different family:
* at N=13,c=2, delta=3/41, the phase mass of {1..12,26} is exactly 1/533=1/(13*41), not a claim about whether 3/41 is a maximum of another board;
* at N=12,c=2, delta=3/38, the phase mass of {1..11,24} is 1/456=1/(12*38), not a construction attaining maximum 3/38.
* as delta decreases to 1/14 from above for N=13,c=2, the mass tends to 1/182; the archive's 14/183 covering well is a different object.

The proof also makes the equality mechanisms separate from Goddyn-Wong floor ties; it is not an unrestricted LRC or AP uniqueness proof. Archive [gap-comparison synthesis](https://github.com/eliottcassidy2000/math/commit/27c9c9c58cfb4628963b71ec402a74ede364b7cf), [two-ladder checkpoint](https://github.com/eliottcassidy2000/math/commit/4d353691f6ac738ac16b7f89d0242c192c3ff314), [physical endpoint windows](https://github.com/eliottcassidy2000/math/commit/8c2cd801881f14fdf5f69c7dc3102bd8096f1138). The peer's [shifted comb count](https://github.com/eliottcassidy2000/each-problem/commit/1a1b113f1bedf144ad4af45f3eed6e51a369e673) distinguishes continuous measure and named contacts in the same way.
