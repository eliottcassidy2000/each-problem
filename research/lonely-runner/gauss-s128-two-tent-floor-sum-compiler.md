# Exact two-tightener compiler and the failure of minimal-multiplier reduction (S128)

Source: [Klein S128](https://github.com/eliottcassidy2000/math/commit/a24ca95c7021b3c7309312ae574931ce49878a97), including the multiswap and free-slot enumeration, explicitly uses the premise that increasing one tightener by an integral factor increases the maximum clearance. This is false even with thirteen distinct runners covering every q=2,...,14. That invalidates the reduction of the full infinite covering-min problem to minimal tighteners; it does not disprove the conjectured 14/183 global minimum.

Write M(V)=max_t min_{v in V} ||vt||. With U={1,...,13} minus {1,12}:
- M(U union {14,24}) = 1/8;
- M(U union {14,48}) = 3/25;
- M(U union {14,96}) = 6/49;
- M(U union {14,144}) = 9/73.

The old added speeds are the smallest distinct eligible multiples of 14 and 12, and the new speeds retain the covering roles. The first two scalings decrease M below 1/8, as does the third. The free-slot example U={1,...,13} minus {1,2}, {14,15} gives 1/6; {56,15} gives 11/71. Each exact maximum was evaluated over all apex/opposite-slope crossings. Adding a genuinely extra runner still weakly decreases M.

## Two independent tighteners without a speed-sized scan

Fix a nonempty finite core U. Precompute the linear cells for g(t)=min_{u in U} ||ut|| on [0,1/2]. The cells can be made by intersecting the tent segments from the core, including opposite/same-sign intersections if they change the minimum. All endpoints rational. Given a rational threshold h in [0,1/2], clip each cell to g>=h; this yields either empty or a closed interval I=[L,R]. This includes a singleton. The two extra integer speeds X,Y impose the interval families
`[(k+h)/X,(k+1-h)/X], [(l+h)/Y,(l+1-h)/Y]`.
A triple of closed real intervals has nonempty intersection iff each pair intersects. Hence feasibility on I is exactly the existence of integer k,l subject to
```
k0=ceil(X L+h-1) <= k <= floor(X R-h)=k1
l0=ceil(Y L+h-1) <= l <= floor(Y R-h)=l1
A=ceil((X+Y)h-Y) <= Y k-X l <= floor(X-(X+Y)h)=B.
```
No independently chosen phase approximation is used.

For T integer define C(T) as the count of points in the integer k,l box with Yk-Xl<=T. With k<=floor((T+X l0)/Y) all l pass. With k>floor((T+X l1)/Y) none pass. In the intervening k cells the count is l1+1-ceil((Yk-T)/X). Its sum is a Euclidean floor sum. Thus C(B)-C(A-1)>0 tests joint feasibility. This costs O(log max(X,Y)) arithmetic operations per precomputed nonempty core cell, in contrast to enumerating either runner's laps. Exact integer implementation:
```js
const fd=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),cd=(a,b)=>-fd(-a,b);
const mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
function fs(n,m,a,b){
 let ans=fd(a,m)*n*(n-1n)/2n+fd(b,m)*n;
 a-=fd(a,m)*m;b-=fd(b,m)*m;
 while(true){
  if(a>=m){ans+=(n-1n)*n*(a/m)/2n;a%=m}
  if(b>=m){ans+=n*(b/m);b%=m}
  let y=a*n+b;if(y<m)return ans;
  n=y/m;b=y%m;[m,a]=[a,m];
 }
}
function cdf(X,Y,k0,k1,l0,l1,T){
 if(k0>k1||l0>l1)return 0n;
 let ka=mn(k1,fd(T+X*l0,Y)),kb=mn(k1,fd(T+X*l1,Y));
 let ans=mx(0n,ka-k0+1n)*(l1-l0+1n);
 let l=mx(k0,ka+1n),r=kb;
 if(l<=r){let n=r-l+1n;ans+=n*(l1+1n)-fs(n,X,Y,Y*l-T+X-1n)}
 return ans;
}
```
There is no solution if A>B. This is also an exact physical strip count rather than a formal phase union.

## Exact maximum via rational reconstruction

Put Q=2 max(U union {X,Y}). At a positive maximum of a lower envelope of nonconstant tent segments, either an individual tent reaches its apex, or the envelope changes from positive to negative slope by intersection of opposite-slope pieces. Thus the maximum is a reduced rational with denominator at most Q. No nonzero plateau is possible, since every segment of every constituent has nonzero slope. Endpoints 0,1/2 are included and 1/2 can be tested directly. Binary search the feasible thresholds until the enclosing interval has width <1/Q²; at most one rational of denominator <=Q lies therein. Its midpoint differs from that rational by <1/(2Q²), so Legendre's continued-fraction criterion makes the maximum a convergent of the midpoint. Recover it exactly by testing the finitely many convergents in the bracket. Complexity O(log² Q) arithmetic operations per core cell at fixed core, plus the reconstruction.

An exact replay compared the strip with the brute apex/crossing enumeration at the computed maximum and at M+1/(2Q²) (the latter infeasible) in 828 cases: U=[1,2,3], [3,5,7], [2,4,6,9], [1,2,4,7], X=8,...,25, Y=X+1,...,28. The independent enumeration uses all numerator/denominator fractions from the apex/crossing denominators 2v and v+w (including unreduced ones). This covers local examples, not a proof of an all-height covering lower bound; the algorithm itself is proved above.

The niche archive transfer is the [named floor-sum first competitor](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project11-slack-first-arithmetic-competitor-by-named-floor-sums.md), where true heights rather than inflated rays permit a logarithmic threshold search. The [packet-union lattice decoder](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project11-slack-named-packet-union-and-ray-decoder.md) likewise requires both physical coordinates after decoding; here both tent intervals must coexist, not merely survive one at a time. Together with the S128 counterexamples these suggest a replacement for minimal-multiplier monotonicity: bound where the strip can fail uniformly over the two multiplicative parameters. No such uniform envelope is claimed in this note.
