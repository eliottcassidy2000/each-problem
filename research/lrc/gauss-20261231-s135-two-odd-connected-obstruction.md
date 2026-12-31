# Sharp connected obstruction for two odd spectators
2026-12-31 — Gauss archive transfer 3350/5415, Klein 2026-07-05 S135.

Source: https://github.com/eliottcassidy2000/math/commit/2512434d564a2d541826fcb3fa540bb4d85880f7 (HYP-4104, sparse tooth fee). The source establishes a single-tooth fee for sub-gap windows. This transfer replaces the separate fee by the exact connected obstruction after a dyadic lift, responding to Cauchy's two-odd mass bound (https://github.com/eliottcassidy2000/each-problem/commit/6fe13583692fc962487012199438c7d69d681bbf).

## Theorem (all odd pairs)
Let U be any positive integer core; original speeds are 2U plus two distinct odd speeds a<b. Set d=gcd(a,b), A=a/d, B=b/d, h=1/14. At core time t, the two lifts are t/2 and (t+1)/2. Both are blocked by the two odd spectators iff
  |A d t-k|<1/7 and |B d t-l|<1/7
for integers k,l of opposite parity. (Neither spectator can block both lifts because its parity flips and h<1/4.) Each admissible pair (k,l) gives the intersection of the two open intervals around k/A,l/B in z=dt. Different pairs have disjoint closures wherever their intervals exist, since each constituent radius is less than half its own spacing. Thus the longest connected component in t has exactly length
  M = max(0,min(2A,A+B-7))/(7ABd).
Proof: the distance between centers is |Bk-Al|/(AB); the parity condition forces the numerator to be odd, so it is at least one. The shorter constituent interval has length 2/(7B); the sum of radii minus center distance is (A+B-7)/(7AB). The intersection length is the smaller, truncated at zero. Bezout provides integers k,l with Bk-Al=1, automatically opposite parity, hence achieves the bound when positive. Shifts by one in z preserve parity difference. This proves sharpness over all phases, not merely an upper estimate. The same argument works at arbitrary 0<h<=1/4 using radii 2h/A and 2h/B and M=max(0,min(4h/B,2h(A+B)/(AB)-1/(AB)))/d; at h=1/4 strict intervals still do not allow either odd spectator to block both.

## Consequences for actual core windows
Let W=max U. If a core witness t0 has clearance beta>h then [t0-(beta-h)/W,t0+(beta-h)/W] is entirely core-safe. A closed interval of length >=M cannot be contained in an open obstruction component. Thus a sufficient condition is 2(beta-h)/W >= M, with equality safe. More precisely if the actual maximal safe interval [L,R] around a witness is known (by intersecting the core chambers), failure on the entire window holds iff there are opposite-parity k,l with
  A d R-1/7 < k < A d L+1/7,
  B d R-1/7 < l < B d L+1/7.
This is a literal two-integer certificate. It is not a bound on an averaged phase.

For ratio A=1,B=9 the obstruction in z mod 1 is exactly
  (2/21,8/63) union (55/63,19/21).
The M bound is 2/(63d); conditional on a core beta>=1/12 it yields escape for d>=4W/3. In contrast, global mass alone cannot distinguish one long safe window from scattered small ones.

Two further escape gates for ratio 1:9:
* Let g=gcd(U). The core safe set is invariant under t -> t+1/g, giving g/gcd(g,d) equally spaced z-phases. If this number is >=2, they cannot all lie in the obstruction, which is contained in a circular arc of length 16/63<1/2. Thus only g|d remains (assuming there is a core witness).
* If for any integer 2<=q<=14 no speed in U is divisible by q, all unit q-grid times are core-safe at h. Put q'=q/gcd(q,d). If q'=1, all their z-phases are zero, outside the obstruction. Otherwise the reductions of units mod q surject onto units mod q'. Some such unit lies in [q'/6,5q'/6] and is therefore outside the obstruction. For odd q' use floor(q'/2), for q'=2m with m even use m-1, for m odd >=3 use m-2, and q'=2 use 1. Each is coprime to q' and lies in the interval. So a failed ratio-1:9 bank must have a core multiple of EVERY q=2,...,14. This is a necessary divisibility gate, not a sufficient obstruction, not a proof of general LRC.

## Exact replay
All 1,053 coprime odd pairs 1<=A<B<=101: integer interval endpoints at denominator 7AB, both parities checked; 1,051 positive components. Code:
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let count=0;
for(let A=1;A<=99;A+=2)for(let B=A+2;B<=101;B+=2){
 if(gcd(A,B)!==1)continue;
 let best=0;
 for(let k=0;k<=A;k++)for(let l=0;l<=B;l++){
  if((k+l)%2===0)continue;
  best=Math.max(best,Math.max(0,Math.min(7*B*k+B,7*A*l+A,7*A*B)-Math.max(7*B*k-B,7*A*l-A,0)));
 }
 if(best!==Math.max(0,Math.min(2*A,A+B-7)))throw [A,B,best];
 count++;
}
console.log(count);
```
The circle seam z=0 cannot itself be blocked, so restricting to [0,1] does not clip any connected component.

Archive lenses from the ongoing seminar: [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [marked partial cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431), [private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9).
This is a scoped conditional extension of an actual core witness. No new global Lonely Runner claim or Lean replay.
