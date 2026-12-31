# Transfer 657 (S35): exact all-height penultimate-runner multiple spectrum

Archive index 2939, stable ID mac-mini:2026-07-03:S35, actual [f559c2ee57ce591fb553a0f0b328c31cbf3cc9ba](https://github.com/eliottcassidy2000/math/commit/f559c2ee57ce591fb553a0f0b328c31cbf3cc9ba). S35 proves the AP/Goddyn–Wong replacement axis at n=14 via a far-runner cutoff. [Cauchy's just-verified all-order doubling equivalence](https://github.com/eliottcassidy2000/each-problem/commit/bba9e142ad7b6f6b4a7ec6c9d8d171601b49ebaf) resolves j=2, and the full n=14 single-swap census. We give the exact *entire* spectrum on the multiple axis, including unbounded multipliers and an infinite new multi-multiplier family.

## Theorem

Let q≥4, j≥1, and let r be the least integer >1 coprime to q (equivalently the least prime not dividing q). Put
`V(q,j)={1,…,q−1,q+1,jq}`.
Then
`M(V(q,j)) = max(1/(q+2), j/(jq+r)).`
Consequently with n=q+2 total runners including stationary observer, this set of n−1 speeds is tight iff 2j≤r. In the strict case 2j>r its only maximizing times mod1 are the reflection pair
`t=p/q−1/[q(jq+r)],qquad 1−t,quad p r≡1 mod q,quad 1≤p<q.`
For q=12, r=5 gives M=1/14 at j=1,2 and M=j/(12j+5) at every j≥3. For j=2, r≥4 iff 6|q, so this extends exactly the credited doubling theorem. For any j≥2, choosing q divisible by all primes ≤2j forces r>2j and yields tightness, e.g. q=30,j=3 gives {1,…,29,31,90} at 1/32 and q=210,j=5 gives {1,…,209,211,1050} at 1/212. This does not classify general non-covering or multiple replacements.

## Proof: only two superlevel Farey parent sums

For the AP core 1,…,q−1 use [Cauchy's exact Farey-tent theorem](https://github.com/eliottcassidy2000/each-problem/commit/8e3174d4fabe4ef060caa3ac5af24b457e691f38): a cell with coprime parent denominators a,c and mediant p/s, s=a+c≥q, has peak R=1/s and sides R−aδ and R−cδ, where δ is distance from mediant along the corresponding side. To exceed floor 1/(q+2), only s=q or q+1 matter.

If s=q+1, the runner q+1 has phase integral at the peak, so its distance on either side is at most (q+1)δ. Thus intersection with the respective core loss line has value at most 1/(q+1+a) or 1/(q+1+c). Both parent denominators≥2 (each is≤q−1), so this is at most 1/(q+3), below the floor. No wrap event can improve the upper estimate because distance to any integer is at most the absolute distance to the integer at the peak.

If s=q and we are on the left side (right by reflection), the parent denominator a is a unit mod q. The tail jq is integral at the peak p/q, giving distance≤jqδ. If a≥r, combining with 1/q−aδ bounds the clearance by j/(jq+a)≤j/(jq+r). The only other possible denominator is a=1. Its left parent is 0/1 and p=1. Here the runner q+1 has signed displacement from 1 equal to 1/q−(q+1)δ. Until δ=1/[q(q+1)] its distance is bounded by that positive decreasing line, hence the same tail comparison gives clearance at most j/(jq+q+1)<j/(jq+r). After this zero, its distance is bounded by (q+1)δ−1/q while the AP is still bounded by 1/q−δ. The maximum of the minimum of those two lines is exactly 1/(q+2), at δ=2/[q(q+2)]. This handles the *second side of the added clock*, rather than treating its first danger interval as the entire real line. Therefore the upper bound holds everywhere.

## Proof: both regimes attained

If 2j≤r, then 2j≤q−1. At t=1/(q+2), each of the original speeds 1,…,q−1,q+1 is nonzero mod q+2, and jq≡−2j is also nonzero. The clearance is at least 1/(q+2), and the upper bound equals that floor.

If 2j≥r, choose a=r and p its inverse mod q. Since a and q−a are coprime and each≤q−1, they form the Farey parents around p/q. Set X=jq and δ=1/[q(X+r)]. The point on the left side is between its mediant and its left endpoint (distance 1/(qr)), and the AP tent value and added X distance are exactly j/(jq+r). At p/q the runner q+1 has phase p/q. If p≠q−1 then p≠1 (as r>1), so its distance at center is≥2/q. Its displacement by (q+1)δ is≤1/q because X+r≥q+1. Thus its distance remains≥1/q, no obstruction. If p=q−1, the phase begins at 1−1/q and decreases by at most 1/q, into [1−2/q,1−1/q]; since q≥4 this entire interval is at distance≥1/q. This proves the lower bound in the high regime, including equality.

In the strict regime only an s=q tent side with a=r can meet the upper bound (all exceptional a=1 repairs and s=q+1 sides are below), and equality of the two intersecting affine lines forces the displayed δ. The inverse p is unique, and reflection supplies the other maximizing time. No other time can achieve the height. At the floor equality, additional maximizers may occur; no uniqueness claim there.

## Independent finite replay and archival crosswalk

Checked all q=4,…,100 and j from ceil(r/2) through max(4,r+2) (407 cases), plus j=1 through max(3,ceil(r/2)) (294 cases including overlaps). Enumerate reduced pair-sum fractions p/(a+b) for distinct speeds a,b, integer distance numerators, compare the resulting exact maximum with the formula. This finite maximizing bank is valid because at a nonsmooth maximum the two active affine pieces have opposite slopes (all triangle-wave cusps 1/2 also cannot be global with these distinct AP speeds). There are no failures. The proof above is all-height and all-multiplier.

Three fresh archive mechanisms: [nonregular Hoffman bounds](https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a) warn against equating a scalar extremum with its marked observer; here the inverse unit p specifies the actual maximum rather than only its value. [Diameter ledger with k-dependent onset](https://github.com/eliottcassidy2000/math/commit/eed33a4930f71916dc1246896df76a5b21e2b410) shows why the lower endpoint of a finite scan is substantive; the case 2j≤r is a whole new plateau, not extrapolation of the far tail. [Two Newton polygon branch registers](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2) preserve the two branches before counting coincidences; the exceptional a=1 runner here likewise needs both sides of its integral crossing. Cauchy's [doubling criterion](https://github.com/eliottcassidy2000/each-problem/commit/bba9e142ad7b6f6b4a7ec6c9d8d171601b49ebaf) and [literal Farey tent](https://github.com/eliottcassidy2000/each-problem/commit/8e3174d4fabe4ef060caa3ac5af24b457e691f38) are explicit prerequisites, not discoveries of this transfer. No unrestricted LRC result follows.
