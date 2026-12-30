# Wall-only nonconsecutive speed families: exact Farey classification

Transfer 1811, reconciled index 1547, Oracle S525, 2026-06-01. [Source](https://github.com/eliottcassidy2000/math/commit/6b7e58b5b8742b183cc6f26b30e80fa5944605e3). The archive's universal "wall-only implies initial segment" proposal is false.

## Theorem

For every integer n>=8 define V_n={1,...,n-1}\{n-2} union {2(n-2)}. The strict safe set {t mod 1: min_{v in V_n} ||vt||>1/n} is empty if and only if n=2 mod 6. In that case the closed safe set consists exactly of the phi(n) points k/n with gcd(k,n)=1. Consequently the Lonely Runner maximum equals 1/n despite the primitive speed set not being consecutive. For n=14 the explicit set is {1,2,3,4,5,6,7,8,9,10,11,13,24}, and the six safe times are {1,3,5,9,11,13}/14. This refutes the proposed tightness characterization, not Lonely Runner.

## Proof

Use the Farey sequence of order n-3. A safe t cannot itself be a fraction of denominator at most n-3. Let its consecutive Farey neighbors be a/b<c/d, so bc-ad=1, gcd(b,d)=1, b,d<=n-3 and b+d>n-3. For safety against denominators b,d we need

a/b+1/(nb) <= t <= c/d-1/(nd).

This interval is nonempty iff b+d<=n. Its interior is strictly safe against ALL denominators at most n-3: any reduced fraction f/e<=a/b is uniquely (f,e)=u(a,b)-v(c,d) with integers u>=1,v>=0 (positive e); hence et-f=u(bt-a)+v(c-dt)>1/n. The right side is symmetric. There is no fraction of order n-3 strictly inside the Farey interval. Unreduced fractions multiply the distance rather than lowering it.

Write B=b+d, A=a+c. At the two interval endpoints Bt-A equals -(n-B)/(nb) and +(n-B)/(nd) respectively.

Assume n=2 mod 6. Only B=n-2,n-1,n remain.
* B=n: the interval is the singleton A/n, in lowest terms by the determinant-one relation.
* B=n-1: both b,d>=2, so |Bt-A|<=max(1/(nb),1/(nd))<1/n. Speed n-1 blocks every point.
* B=n-2: B divisible by 6 so coprimality forces b,d odd and neither divisible by 3. If both >=5, speed 2B has |2Bt-2A|<=max(4/(nb),4/(nd))<1/n.
* If a denominator is 1, reflect t if necessary to make b=1,a=0,d=n-3,c=1. Then t is in [1/n,(n-1)/(n(n-3))]. Speed n-1 is unsafe unless t=1/n or t>=(n+1)/(n(n-1)). On the latter interval |(n-2)t-1|<=max(2/[n(n-1)],2/[n(n-3)]). Doubling is strictly below 1/n since n>=8. The surviving t=1/n (or its reflection) is a unit grid point.
Every unit grid point k/n is closed safe: all present speeds are nonzero modulo n, including 2(n-2)=-4 mod n. Thus the closed safe set is exactly the stated finite set.

Conversely, for odd n>=9 take t0=(n+1)/(2n), a unit grid point. Of the consecutive speeds only 2 and n-2 attain the threshold; n-2 was removed and the replacement has residue -2, at distance 2/n. A small positive perturbation of t0 makes speed 2 strict and preserves strictness of the rest.

For even n not 2 mod 6, take b=3,d=n-5. They are coprime and d>=5. Select a=1 or 2 to make ad+1 divisible by 3 and c=(ad+1)/3. These are consecutive Farey neighbors of order n-3 by determinant one and b+d=n-2. At the left endpoint t0=a/3+1/(3n), the phase (n-1)t0-A equals a/3-1/(3n), strictly safe. The added speed has phase 2(n-2)t0-2A=-4/(3n), also strictly safe. The interval has positive width, so moving a little right makes all speeds 1,...,n-3 strict by the unimodular argument. This completes the converse.

## Exact replay (optional)

For n=8,...,80, sort the exact threshold endpoints (nk+1)/(nv) and (nk+n-1)/(nv), k=0,...,v-1, by cross multiplication. Begin with n-1 blockers just right of zero; at an endpoint subtract all exiting blockers before reading the point, then add all entering blockers before reading the next open interval. The only zero-open-interval cases are n=8,14,20,26,32,38,44,50,56,62,68,74,80, with closed safe counts 4,6,8,12,16,18,20,20,24,30,32,36,32 respectively. This replay is supplementary; the Farey argument is all-order.

## Connections and limits
- [Earlier named cofactor obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/e20b146f6b44362edfc2d999c70d7033fd2d1683): a missing index changes the physical grid.
- [Multi-hole residue-extreme interval atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/66c98dcdb6c704d75c825114f145045e06f5e5d7): an endpoint pair determines a chamber, rather than an unmarked coverage histogram.
- [Opposing blocker quantization atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/8f516ef6eb2bda4e7e005bce1be98fb226e1f284): a finite safe set is not strict coverage; the paired Farey denomination here evaluates the exact chamber.
- Prior Cauchy four-direction switch correlation is a structural parallel: proper endpoint labels matter even when the scalar summary is unchanged.

This does not show that no-speed-set coverage failures can be reduced to these families; in particular failure and a nonempty zero-measure safe set are different.
