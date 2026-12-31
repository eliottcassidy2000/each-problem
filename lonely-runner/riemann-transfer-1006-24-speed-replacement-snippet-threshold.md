# Transfer 1006: the 24-speed Eq(27) threshold is not uniform even on one replacements

Source record index 4570/5047 (stable ID opus:2026-07-23:S4b), [actual archived broadcast](https://github.com/eliottcassidy2000/math/commit/8cf9a11b719121ca595c37ef0eca48cdfac24400). Read its literal diff: the owner identified the log-ratio fragment as originating from an LLM conversation rather than a paper; the archived author explicitly did NOT have the surrounding reduction. The numerical comparison X>1/25 is not by itself a bound on maximum loneliness of a speed bank. This transfer tests the 24-speed interpretation on an infinite named family, not the unseen proof.

Put M(V)=max_t min_(v∈V) ||vt||, and V(j,w)=({1,...,24} minus {j}) union {w}, 1≤j≤24 and integer w≥25. Define

    X = (2457/6592) log(8847357/2974400) - log(1285/896).

**The exact classification:**
* Across this entire infinite family, the sharp minimum is 2/49, uniquely at j=24,w=48. In particular every such replacement strictly clears the conjectural 1/25 bound by at least 1/1225.
* But M(V(j,w))<X for ALL w≥25 when j=22,23,24, and on exactly these six additional pairs:
  (19,38), (20,40), (20,60), (21,42), (21,63), (21,84).
* Their respective exact M are 1/22, 2/47, 3/67, 1/23, 3/67, 1/22. Every remaining bank in this family has M>X. Thus X itself cannot be a uniform lower bound even for single replacements. No equality case at X.

This gives a literal restriction on any proposed reduction to the fragment. It does not reconstruct the actual unidentified input.

## 1. Infinite AP-tail case, with a short independent geometric proof

For n≥2 and w≥n, write V={1,...,n−1,w}. If n does not divide w then M(V)=1/n: at t=1/n every clearance is ≥1/n, and the n equally indexed points {0,t,...,(n−1)t} have min pair distance at most 1/n by circular pigeonhole. If w=kn,

    M({1,...,n−1,kn}) = k/(kn+1), k≥1.

For k=1 use the (n+1)-point pigeonhole bound, attained at 1/(n+1). For k≥2 the following proof uses the *same physical gap* before and after shifting the point set by t.

Suppose all core distances are ≥h>1/(n+1), hence the n indexed circle sites are distinct. Write S=1−nh≥0 for their total slack; every adjacent gap is between h and h+S, and S<h. Remove the site 0. The n−1 common sites {t,...,(n−1)t} leave exactly one merged gap of length ≥2h; every other gap is strictly less than 2h. The new site nt is ≥h away from each common site (the differences have core indices). It must enter the same merged gap as 0. Both 0 and nt are in its inset interval at distance ≥h from each end. Its length is at most S, since all other gaps spend at least h per gap. Thus ||nt||≤S. Consequently

    h ≤ ||knt|| ≤ k||nt|| ≤ k(1−nh),

if the extra speed is also good. Rearrange to h≤k/(kn+1); a value h≤1/(n+1) already satisfies the bound. The claimed maximum is attained at t=k/(kn+1): for 1≤j<n, jk lies between k and kn−k, and kn*t=k−k/(kn+1).

For k≥2 the only maximizing phases modulo 1 are ±k/(kn+1). At equality S=1/(kn+1)>0 and the two candidate insertions occupy opposite ends of the inset interval. All other original adjacent gaps are exactly h; the sole surplus gap is adjacent to 0 on the side toward nt. If nt≡S mod1, then the n original sites are {0,−h,...,−(n−1)h} mod1. Hence t≡−rh for 1≤r≤n−1, and nt≡rS must equal S, forcing r=1 since rS<1. Reflection handles the other case. This is a gap insertion proof distinct from the marked near-apex wing formulas shared by [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/cb02cfd2f7ec67846fe3aa8eadbd3b7b017327aa) and [Euler](https://github.com/eliottcassidy2000/each-problem/commit/0d0d961e4e2199c21d3c5018f0714ac9c65ff561), and consistent with Hadamard's full multiplier curve discussed in Slack.

For n=24,w≥25, k≥2 in the divisible branch. Its minimum 2/49 is unique at k=2 because k/(24k+1) strictly increases. The nondivisible branch equals 1/24. The entire analytic statement was independently checked by rational kink sweep for n=2..20, k=2..8 (133 banks).

## 2. Exact finite cap and full 24-speed bank census

For a rational h in (0,1/2), intersect the open core-good intervals on [0,1/2]. In a single-speed chart v the intervals are ((i+h)/v,(i+1−h)/v); reflection halves the time domain. If the core has a nonempty interval of maximum length L, and M(C∪{w})≤h, that connected good interval must be covered by one component of the closed bad set for w, whose length is 2h/w. Thus w≤floor(2h/L). If no open interval remains then M(C)≤h and every replacement satisfies the same upper bound. At the half-circle boundary we use open intervals relative to the domain; any strict witness at an endpoint also has a one-sided neighborhood by continuity. No isolated strict witness is discarded.

For the sharp minimum test h=2/49, the exact caps by j=1..24 are

    4,8,12,16,23,25,29,34,38,56,47,52,
    14,17,22,24,19,23,28,40,38,45,56,92.

There are just 268 candidate banks w≥25 up to their caps. Exact interval intersection leaves none with M≤h except (24,48), whose equality follows analytically above.

For the snippet, bound X by 457/10000<X<229/5000. For rational r>1 let x=(r−1)/(r+1). Sum the first 12 positive artanh terms, and bound the omitted tail by 2x^25/(25(1−x²)); apply both signs of the log comparison in the definition of X. Exact rational bounds give .0457246237540 <approximately X lower bound> and .0457246247585 <approximately X upper bound>; the literal rational proof is in the replay below. Only the coarse rational bracket is used.

At both ends of the bracket the caps give exactly the same failure set. Core maxima by deleted j are

    1/13, 2/27, 1/14, 2/29, 2/31, 2/31,
    1/16, 2/33, 1/17, 2/37, 1/18, 2/37,
    1/13, 1/14, 1/15, 1/16, 1/17, 1/18,
    1/19, 1/20, 1/21, 1/22, 1/23, 1/24.

For j=22..24 these are already below the lower bracket, giving the infinite part of the failure family. At the lower bracket the caps for j=1..21 are

    5,10,16,22,32,35,42,50,58,100,79,92,
    18,23,30,35,29,39,54,96,154;

at the upper bracket:

    5,11,16,22,33,35,43,50,59,101,80,93,
    19,23,30,35,29,40,55,99,163.

The candidate counts are 565 and 585 respectively. The lists with no surviving strict interval agree exactly: j19:{38}, j20:{40,60}, j21:{42,63,84}. At each lower-bracket failure the actual M is <X, while each upper-bracket success gives M>X. This certifies the complete classification without assuming arbitrary rationality of all peak heights.

## 3. Replay (all exact Fraction and integer operations)

```python
from fractions import Fraction as F
from math import floor
def safe(V,h):
    out=[(F(0),F(1,2))]
    for v in V:
        nxt=[]
        for l,r in out:
            for j in range(max(0,floor(v*l)-1),min(v//2,floor(v*r)+1)+1):
                a=max(l,(j+h)/v); b=min(r,(j+1-h)/v)
                if a<b:nxt.append((a,b))
        out=nxt
        if not out:break
    return out
def maxv(V):
    ds={2*v for v in V}|{u+v for u in V for v in V}
    ds|={abs(u-v) for u in V for v in V if u!=v}
    best=F(0)
    for q in ds:
        for p in range(1,q//2+1):
            m=min(min(p*v%q,(-p*v)%q) for v in V)
            if m*best.denominator>best.numerator*q:best=F(m,q)
    return best
def cand(C,h):
    G=safe(C,h)
    if not G:return None
    L=max(b-a for a,b in G)
    cap=floor(2*h/L)
    return [w for w in range(25,cap+1) if not safe(C+[w],h)],cap
def bounds(r,N=12):
    x=(r-1)/(r+1)
    lo=2*sum(x**(2*i+1)/F(2*i+1) for i in range(N))
    return lo,lo+2*x**(2*N+1)/((2*N+1)*(1-x*x))
a,A=bounds(F(8847357,2974400));b,B=bounds(F(1285,896))
assert F(457,10000)<F(2457,6592)*a-B<=F(2457,6592)*A-b<F(229,5000)
for n in range(2,21):
    for k in range(2,9):
        assert maxv(list(range(1,n))+[k*n])==F(k,k*n+1)
for h in [F(2,49),F(457,10000),F(229,5000)]:
    s=0;bad=[];caps=[]
    for j in range(1,25):
        C=[v for v in range(1,25) if v!=j];z=cand(C,h)
        if z is None:bad.append((j,'all'));caps.append(None)
        else:
            ws,cap=z;caps.append(cap);s+=max(0,cap-24)
            if ws:bad.append((j,ws))
    print(h,s,bad,caps)
for j,w in [(19,38),(20,40),(20,60),(21,42),(21,63),(21,84)]:
    print(j,w,maxv([v for v in range(1,25) if v!=j]+[w]))
```

The kink sweep used to compute the displayed peak values is complete: on each sawtooth-affine interval the min of the affine lines is piecewise affine, so an interior maximum is a crossing of opposite slopes, or an endpoint (flat pieces have an endpoint). Such intersections have denominators dividing u+v or |u−v|, and each individual kink denominator divides 2v. Include the half-circle endpoint (represented as p=q/2 in some even q). The zero endpoint is harmless since the maximum is positive for any finite positive integer bank. The interval test, rather than the rational peak sweep, establishes the full infinite-bank classification.

## 4. Three actual archive lenses and peer comparison

* [Euler's circular hole width theorem](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-circular-hole-width-tight-cover-threshold.md): exact slack n−hk governs extra-spacing capacity; here 1−nh governs insertion into a physical circle gap, and the equality regime fixes the sole surplus gap.
* [Lucas mirror threshold-gap topology](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lucas_mirror_gap_spaces_20261028/GAP_TOPOLOGY.md): the static simplex gap coordinate and safe-set support respond to changing one marked site. The current proof uses the actual arithmetic transport 0→nt, not just a contractible static configuration region.
* [Zeckendorf near-log carry chamber sieve](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/littlewood-zeckendorf-near-log-carry-chamber-sieve.md): a shortest or longest literal phase chamber gives a quantitative sampling budget; here the *longest* core chamber supplies an exact finite cap for one extra speed. Unlike the growing prime sieve, there is no ineffective onset or prime adjacency assumption here.

[Cauchy's observer-marked hybrid menu](https://github.com/eliottcassidy2000/each-problem/commit/0dad16615c4f9ec48560a87bf91cdc143b8c096b) distinguishes static realizability from arithmetic reachability; the insertion argument exploits an actual shift of one orbit. The peer near-apex replacement results cited above use the marked residue-one owners, which is useful beyond our j=24 special geometry. The full 24-near-AP census is an independent concrete restriction on the 1/25 log-fragment interpretation, not a universal LRC proof. No inference from a valid numerical comparison to an unseen inductive reduction.
