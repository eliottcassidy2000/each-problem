# S598 — exact AP bad-count law, deletion entropy and nonunique full Helly core

Source [Opus S598, HYP-2151](https://github.com/eliottcassidy2000/math/commit/2f670bf0c664c5f9b7bb4a1a386e40f30d4e6545). The ledger of conditional clearance ratios is valid until its first zero; after zero there may be 0/0 ratios. Measure-zero means no strict improvement, not an empty closed safe set, and by itself does not prove global tightness. The AP is known deletion-minimal in every order ([S545](https://github.com/eliottcassidy2000/each-problem/commit/9915b2f472cdddae27eb0a30b358c660d7f1db4a), [Gauss exact one-deletion measure](https://github.com/eliottcassidy2000/each-problem/commit/6d5d3d92805bc6fe2703db7f700ef614b5484434)). We give a full measure law for every retained AP subset, an exact tail distribution and deletion transform, and a counterexample to uniqueness of the deletion-minimal core.

## 1. All subset strict-safe measures, by two Farey rays

Let n>=3, N=n−1, delta=1/n. For A subset [1,N], put a_q=min{j>=1: jq in A}, infinity if absent. For consecutive fractions a/q,b/r in Farey sequence F_N (q,r<=N, gcd(q,r)=1, q+r>=n), write x=qt−a, y=b−rt, so x,y>=0 and rx+qy=1. Every bad speed v<=N (||vt||<=delta) is a multiple of one of these two denominators, with the nearest-integer numerator the same multiple of a or b. Indeed represent the integer vector (v,p), p its closest integer, in the unimodular basis (q,a),(r,b). If its coefficients are both positive, v>=q+r>=n impossible; both negative contradict v>0; opposite nonzero signs give error at least x+y>=1/N>delta. Hence exactly one coefficient is positive and the other zero. This works for q=1 as well; no duplicate bad label since delta<1/2 and the closest integer is unique.

Within the open cell, A is strictly safe iff a_q x>delta and a_r y>delta, omitting either condition if its multiplier is infinite. Parameter u=rx is uniform affine from 0 to1 over a time interval of length 1/(qr). Therefore the exact total strict safe measure is
```
mu(A) = sum_(ordered q,r<=N, gcd=1,q+r>=n)
         [1−r delta/a_q−q delta/a_r]_+ /(qr).
```
Every ordered denominator pair satisfying the displayed constraints occurs once in F_N. Here a_q means the smallest retained MULTIPLIER, not the actual speed q a_q. This gives all AP subset measures without enumerating every speed wall; no complement or mean approximation. The same argument works when delta<1/N. Boundary points do not affect measure.

## 2. Exact bad-count law at the native floor

For uniform t on the unit circle let B=#v in [1,N] with ||vt||<=1/n. The AP pigeonhole gives B>=1. In the Farey cell, the bad counts on the endpoint rays are
A_q=min(floor(N/q), floor(delta/x)),
B_r=min(floor(N/r), floor(delta/y)).
If both rays contribute, each contributes exactly one: A_q>=2 implies q<=N/2, and B_r>=1 would give rx+qy<=r/(2n)+q/n<=N/n<1, contradiction. Symmetrically for B_r>=2. Thus for every integer k>=3, B>=k occurs precisely in the small collars
```
|t−a/q| <= 1/(n k q)   (mod 1),
gcd(a,q)=1, q<=floor(N/k).
```
Indeed a ray of length k forces this condition; conversely in that collar the k multiples q,2q,...,kq are all bad. Each such radius lies inside the two adjacent F_N intervals, since 1/(nkq)<1/(Nq). Distinct collars are disjoint by reduced fraction spacing >=1/(qr), since the sum of radii is (q+r)/(nkqr)<1/(qr). At q=1 count the wrapped collar once with phi(1)=1. Thus
```
Pr(B>=k) = (2/(n k)) sum_(q<=floor(N/k)) phi(q)/q,     k>=3.
```
The tail is zero past N. The two remaining values are determined exactly by Pr(B>=1)=1 and E B=2N/n, since each individual speed has bad mass 2/n:
Pr(B>=2)=2N/n−1−sum_(k>=3)Pr(B>=k).
This determines the complete bad-count distribution. The measure of times with exactly one named blocker averaged over all deletions is its B=1 mass, rather than a measure of a generic tight set.

## 3. Limiting law, logarithmic variance and deletion transform

The elementary identity phi(q)/q=sum_(d|q)mu(d)/d gives
sum_(q<=X)phi(q)/q=(6/pi²)X+O(log(X+1))
by summing floors and using the absolutely convergent sum of mu(d)/d². For fixed k>=3 the tail tends to 12/(pi² k²); it is uniformly <=2/k², so tail sums converge. In particular
```
Pr(B>=2) -> 15/pi²−1;
Pr(B=1) -> 2−15/pi²;
Var(B) = (24/pi²)log n + O(1).
```
For the variance use E B²=sum_(k>=1)(2k−1)Pr(B>=k). The accumulated totient error is O((1/n) sum_(k<=N) log(N/k+1))=O(1), by grouping or integral comparison. Meanwhile the leading sum from large k is (24/pi²)(N/n)log N+O(1). E B is bounded. Thus the count has a stable finite mean and a growing second moment caused by rare deep collars.

Delete each of the N labels independently with probability p. A time survives strictly iff every actual bad label is deleted. Expected strict-safe measure is exactly E[p^B]. If delete exactly h distinct uniformly chosen labels, replace p^b by binom(N−b,h−b)/binom(N,h), zero for b>h. Thus the complete tail law determines both deletion-entropy experiments. For p in (0,1], tail summation gives exact limiting Bernoulli value
```
lim E[p^B] = 1−(1−p)[1+p(15/pi²−1)
                   +(12/(pi² p))(Li_2(p)−p−p²/4)].
```
Here Li_2(p)=sum p^k/k²; the endpoint p=0 gives zero by continuity and p=1 gives one. This is an expected *measure*, not the logarithm of expected measures or expectation of the log when a zero-event occurs.

## 4. Full-Helly uniqueness is false even for primitive positive banks

The known n=14 Goddyn-Wong swap V={1,..,11,13,24} is tight and deletion-minimal in the same precise strict-measure sense as AP. To verify nonuniqueness independently, enumerate all actual boundary points (kn±1)/(nv) of its 13 speeds using their exact common denominator. On each open cell calculate the bad mask at its midpoint. The full strict good measure is zero, and time1/14 provides the closed floor witness. Single-deletion strictly safe masses, in ascending speed order, are:
```
1:5/84, 2:11/364, 3:11/273, 4:97/4004, 5:101/3003,
6:241/12012, 7:5875/72072, 8:899/42042, 9:3273/56056,
10:1520/63063, 11:391/5880, 13:697/17640, 24:426/35035.
```
All are positive. Monotonicity then gives positive strict measure for every proper subset. V is primitive (gcd1), is not a scaled AP, and has the full measure-zero trapping number13. Thus the S598 assertion of unique full-Helly isostatic AP is false. This is not a counterexample to ordinary Lonely Runner.

## Verification and links

Construct all rational bad walls using common denominator D=n*lcm(1,...,N) and classify exact midpoint bad labels through n=80: 168,752 cells and 3,003 tail comparisons agree. For n=3..12 all 4,092 subsets were checked individually against the Farey measure formula; exact integer lengths, no floats. For n=14 the AP bad-count mass is approximately (0.53009847,0.34291740,0.12698413) at B=1,B=2,B>=3 respectively. Independently audited the Farey rays, tail, convergence, variance and deletion transform.

Three archive lenses: [two-smallest Farey owners](https://github.com/eliottcassidy2000/each-problem/commit/0a6d9ab02049f8f18338dda141d29701815130cd) characterizes a different ordered-minimum problem; [general multi-hole phase compiler](https://github.com/eliottcassidy2000/each-problem/commit/2c657a3298d863ec386dd77a223ff960fac16074) uses near-integer windows; [S593 prime-support exact swap family](https://github.com/eliottcassidy2000/proven-conjectures/commit/c15bf4d1eaaecb884808faca0865a249434393ca) gives actual tight nontransversal swaps. Gauss's [single-deletion measure](https://github.com/eliottcassidy2000/each-problem/commit/6d5d3d92805bc6fe2703db7f700ef614b5484434) is a specialization of the new subset formula. The logarithmic dispersion emerges from the exact named collars; no monotone law relating Hamilton count, Helly order and clearance measure or unrestricted LRC proof follows.
