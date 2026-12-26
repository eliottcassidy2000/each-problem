# Pass 510 — All-height multiple-fiber packing and sharp witness chart

Source [Death-star S59h](https://github.com/eliottcassidy2000/math/commit/1dbdb7822e647fc5a1249c15b970cf5aae86b5e3), index 4221, formalizes L1–L3 in Lean: divisibility certificate, width-two pigeonhole, and unsorted packing. The source reports 13 kernel-pure declarations. This transfer gives a general mathematical proof and exact replay, not a new Lean build.

## 1. A shorter complete residue certificate with arbitrary omitted multiples

For N>=i>=2, D>=2 and b>N-i, gcd(i,b)=1, let Q=Di+b. Find r in 1..i-1 with br≡1 (mod i) and set a=(rQ-1)/i. Then ia=rQ-1, so a is a unit modulo Q, even if gcd(b,D)>1. For any v and residue rho, va≡rho (mod Q) iff v+i*rho≡0 (mod Q). This follows by multiplying by i, no binder division is needed.

The bad speeds in [1,N] at target D/Q are exactly
```
{i,2i,...,(D-1)i} intersect [1,N].
```
Indeed |rho|<D puts v+i*rho strictly between -Q and Q, because b>N-i, so the congruence implies v=-i*rho. Conversely these named multiples have distance <D/Q. For the far speed Di, ia≡-1 gives residue -D exactly. This proves a literal deletion-mask certificate, with arbitrary b, not only p=2D-1, and permits multiple deletion. A speed outside the base interval can be tested by the same residue band. This is not by itself a maximum-height proof.

Independent exact replay: N=3..55, i=2..N, D=2..10, n-i<b<=n-i+10, gcd(i,b)=1: 80,793 cases, 3,020,112 individual residues, including 24,373 gcd(b,D)>1 cases and 33,792 multiple-hole cases. All match.

## 2. Exact all-order family (including arbitrary admissible padding)

Let i>=2,k>=1,D>=k+1 and define the retained base B=[1,ki] minus the multiples of i. Write Q=(D+k-1)i+1, t0=(D+k-1)/Q. Then
```
M(B union {Di}) = D/Q,
maximizers = t0 and 1-t0 modulo one.
```
In particular one can restore the original order ki by adding (D+1)i,...,(D+k-1)i. More generally any additional speeds preserve this exact global maximum iff their residue distances at t0 are at least D/Q: the original maximum is attained only at t0 and its reflection.

**Floor.** Take b=(k-1)i+1 in section 1. The retained base is precisely the good part of the former full interval; Di gives equality. The other k-1 far multiples have residues -(D+j) for 0<=j<k, all of absolute least residue >=D because i>=2 and D+k-1<Q/2.

**Packing upper bound.** Fix t and let h=min_{v in B union {Di}} ||vt||. If h=0 there is nothing to prove. Partition the ki+1 orbit points jt (j=0,...,ki) into i colors by j mod i. Put a one-sided length-h arc at each orbit point. Arc interiors from different colors are disjoint: the index difference is a surviving speed in B. All colors except 0 have k points; color 0 has k+1. Put u=||it||.

If u>=h and k>=2, select two consecutive same-color points in each color; their arc interiors are disjoint. Then 2ih<=1 and h<=1/(2i)<D/Q. If k=1, select both color-0 points and one of each other color; (i+1)h<=1 and h<=1/(i+1)<D/Q.

If u<h, the arcs in each color overlap consecutively along the signed step +/-u. No single color can fill the circle because every other color contains a positive arc. Hence its union length is exactly h+(number of points-1)u. Summing these disjoint unions gives
```
i h + (ki+1-i)u <= 1.
```
The extra speed Di implies h<=||D it||<=D u. Substitution gives
```
((D+k-1)i+1)h <= D.
```
This is the unsorted packing certificate with an explicit credit for overlaps within one color.

**Uniqueness.** At equality u=h/D=1/Q and the color arcs tile the circle up to boundary. With either sign of the step, one color union (at index 0) has endpoints in (1/Q)Z, and all color union lengths are integer multiples of 1/Q. Thus every color boundary lies in that grid; color 1 then forces t in (1/Q)Z. Since ||it||=1/Q and Q≡1 mod i, write t=a/Q; the solutions of ia≡±1 mod Q are precisely a=D+k-1 and Q-(D+k-1). This also proves the exact additional-speed condition, by compactness and uniqueness.

**Concrete number connection.** i=8,k=3,D=4 gives order24 with the three holes 8,16,24 replaced by 32,40,48. Q=49 and the exact maximum 4/49 at t=6/49 (plus reflection). This is above the first-gap regime, not a new below-floor or near-floor attainer. It shares 4/49 arithmetically with the lower dyadic quantile at depth 4 from [pass508](https://github.com/eliottcassidy2000/each-problem/commit/f8a38f208a42b731739ee6e00710981e5654ac22), a different mechanism.

## 3. Exact brute replay
For 1<=k<=6, 2<=i<=12, k+1<=D<=k+4, construct the full-size board. Enumerate all t=a/q in [0,1/2] with q a sum of two distinct speeds. A maximum of distance tents must occur at opposite slopes; an all-half-integer maximum cannot occur when 1 and an even retained speed or far even speed coexist. If a single tent apex is active at height 1/2, every speed would have to attain 1/2, which does not happen on the tested boards (for i=2, even far speeds are present). In 264 boards, 6,527,047 integer comparisons give the predicted height and unique reflected time. Replay:
```python
from fractions import Fraction as F
from itertools import combinations
for k in range(1,7):
 for i in range(2,13):
  for D in range(k+1,k+5):
   v=[x for x in range(1,k*i+1) if x%i] + [j*i for j in range(D,D+k)]
   Q=(D+k-1)*i+1
   best=F(0); times=set()
   for q in {x+y for x,y in combinations(v,2)}:
    for a in range(1,q//2+1):
     h=F(min(min((x*a)%q,q-(x*a)%q) for x in v),q)
     if h>best: best=h; times=set()
     if h==best: times.add(F(a,q))
   assert best==F(D,Q) and times=={F(D+k-1,Q)}
```

Scope: exact for this retained residue-fiber family, including unrestricted additional admissible speeds, not general Lonely Runner or a classification of six-small boundary. It develops the count-without-sorting proof in the archive; it does not assert that the new statements were kernel checked.
