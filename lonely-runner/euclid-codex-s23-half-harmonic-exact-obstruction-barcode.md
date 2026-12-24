# Codex July16 S23: all-height half-harmonic obstruction barcode

Archive pass 141, final-index3850. Source [S23 endgame discharge](https://github.com/eliottcassidy2000/math/commit/f8a20a03e4c9e692b30c8d4d4170a36234da164e). Its terminating d=2 and all-fine d=3 are already proved, while a nonterminating two-adic tower requires a selected witness. Later archive [THM-3878](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-3878-lrc14-eleven-plus-two-harmonic-absorption-seam-collapse.md) computed cyclic slack for its bounded 5,855-pair atlas and notes the scalar-mass barrier 4/63. We give the complete all-height component barcode, recover that maximum mass analytically, extend the sharp width filter to arbitrary odd pairs, and identify the exact three ratio types remaining at relative scale >=1. This is not a closure of the deep exceptional dispatch.

## 1. Two half-detuned phases and their exact failure geometry

Suppose a 13-speed family has eleven harmonic speeds g u_i and exactly two exceptional speeds with reduced denominator 2 relative to g. Thus g is even and exceptional speeds have absolute values g n_1/2 and g n_2/2, n_1,n_2 positive odd. Divide n_1,n_2 by their common odd factor h and order the resulting coprime odd pair A<B (equal absolute speeds are already a lower-runner case). Write v=h u mod1 for the harmonic phase u. The two branch parities present exception phases A v/2, B v/2 and their simultaneous half-turn. A parity is bad for a row iff the corresponding phase is within 1/14 of an integer. Failure of both parities is exactly the pullback under v=h u of the open set C(A,B): both ||A v||,||B v|| are <1/7 and their nearest-integer parities are opposite. This condition is well-defined mod1 because A,B are odd. In v coordinates it is the double of the half-periodic union
(D_A intersect (D_B-1/2)) union ((D_A-1/2) intersect D_B),
D_j={x:||j x||<1/14}. The two cross terms are disjoint, and doubling is injective on either one since shifting by a half-turn exchanges them.

## 2. Complete component barcode

For any half-integer r=d+1/2, d integer, with |r|<(A+B)/14, the barcode contains ONE component of length
```
ell_r = 2/(AB) * ([(A+B)/14-|r|]_+ - [(B-A)/14-|r|]_+).
```
There are no other components. Proof: A- and shifted B-teeth have centers i/A and (j+1/2)/B. Their signed distance scaled by AB is B i−A j−A/2 mod AB. Since gcd(A,B)=1 and A odd, every half-integer class modulo AB occurs exactly once among the A B center comparisons. The sum of half-widths is (A+B)/14 on this scaled line, difference of half-widths (B-A)/14. Overlap is exactly the difference of the two truncated cones shown. It lies strictly inside the half-period (A+B)/14<AB/2, so no duplicate shifts. Within a cross term all component intersections are disjoint and have strictly separated interiors because teeth of either owner are disjoint with positive intervening gaps. Distinct open intersections cannot merge after doubling: if two images overlapped, their preimages would coincide or differ by a half-turn, the latter lies in the disjoint opposing cross term. Contact at an endpoint cannot merge open components: if it belonged to the failure set it would have an open neighborhood not contained in either preimage boundary. This proves the barcode and all endpoint cases. The count is 2 max(0,ceil((A+B)/14−1/2)). The erosion by a closed interval of length w has eligible center mass exactly sum_r [ell_r−w]_+, since containment in an open component requires strict endpoint margins.

The largest length has the particularly simple exact formula
```
beta(A,B)=min(2/(7B), [(A+B-7)/(7AB)]_+).
```
Hence the universal two-branch clearing criterion A+B<=7, and among ALL distinct odd primitive pairs the maximum beta is 2/63 uniquely at (1,9). Indeed B>=13 gives beta<=2/91; B<=11 is a finite fixed comparison of coprime odd a<b with the displayed formula (list of those above 1/42 below). For the entire infinite set of pairs the only cases with beta>1/42 are
(1,9): 2/63; (1,11): 2/77; (3,11): 2/77.
This is stronger in scope than an atlas-specific maximum (the latter did not contain both 11-ratio types).

For total mass use T(s)=sum_{d in Z}[s-|d+1/2|]_+=s²-||s||² for s>=0; sum the barcode to obtain
```
mu(C)=2/49 + 2/(AB) (||(B-A)/14||² - ||(B+A)/14||²).
```
It recovers the known mass 4/63 at (1,9). In fact this is the global maximum, uniquely there: for AB>=23, mass<=2/49+1/(2AB)<4/63. For AB<=22 the possible distinct primitive odd pairs are (1,3),(1,5),...,(1,21),(3,5),(3,7); substituting gives maximum 4/63 only at (1,9). The formula also supplies every component moment (sum ell_r^p) without a full phase sweep. No scalar mass comparison alone implies the arbitrary-body case.

## 3. Infinite relative-scale closure

Let U=max_i |u_i|. Cited LRCUpTo13 supplies an eleven-harmonic witness u_0 at clearance >=1/12. Lipschitz control gives the closed interval u_0±1/(84U) all safe at 1/14. It maps under v=h u to a connected arc of length h/(42U) (or covers the circle if length>=1). If this entire interval were forbidden by the exceptional pair, it would have to fit strictly inside one open obstruction component. Necessarily h/U<42 beta(A,B).

Thus for every half-harmonic pair at relative scale h>=U only the three listed ratios survive this selector, with h/U<4/3 for (1,9) and <12/11 for (1,11),(3,11). In particular h>=4U/3 closes the whole half-harmonic family directly from the lower-runner citation, without any bounded atlas or divisibility height condition. It still leaves h<U and the three narrow strips. The source THM3878 all-order symbolic cut already used cyclic slack within its specific cube atlas; the added content is the exact barcode formula and unrestricted classification by shape, not a claim that the old relative-scale argument was new.

Independent exact controls: all 526 primitive odd pairs through odd 71, literal rational open interval/event sweeps in v, matching the 5,414 component lengths of the formula exactly. Maximum and threshold comparisons use exact integer inequalities.

## 4. Roots and scope

S23 selected detuned phase, S22 normalized circle atlas including endpoint contacts, S20 exact modulo-depth phase histogram. Peer S191's normalized gap groups and S192 prime-clock witness show why the geometry of actual gaps supersedes arbitrary speed caps; the barcode here is an exact two-owner special case, not the full harmonic-safe intersection. Peer S246 exceptional word reset similarly distinguishes a formal universal rule from a few named exceptions. The three-branch q2/q4 and q3 residuals and dissociated B5 supply remain open. No inference of LRC(14) or any other open conjecture solved.
