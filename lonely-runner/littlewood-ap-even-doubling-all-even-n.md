# Complete even-n AP doubling extension without primality

2026-12-30. Extends [the all-prime exact AP even-doubling classification](https://github.com/eliottcassidy2000/each-problem/commit/6f7dbdab65a2e56fddb36541d17e2be429bb01e2) to every even n≥4. All conclusions here concern this mask family, not arbitrary speed banks.

Start with AP speeds 1,...,n−1 and simultaneously double any selected even labels, retaining only distinct-speed banks. In index coordinates i=v/2, 1≤i≤n/2−1, legality is exactly the upper-closure condition on the finite doubling chains: if i is selected and 2i remains in range, then 2i must be selected. A legal mask chooses a suffix, including empty, in each chain. The exact number of legal masks is therefore
```
∏_{odd o≤n/2−1} (1+L(o)),
L(o)=1+floor(log₂((n/2−1)/o)).
```
Each nonempty suffix removes precisely its bottom original even label b (the hole) and adds precisely a doubled top label beyond n−1. Every hole has 2b present among final speeds.

## 1. Exact full safe set

The exact Farey clipping and no-interior-danger proof from the prime classification did not use primality. For completeness, take Farey order n−1 and adjacent a/b<c/d. Every endpoint is unsafe because its denominator is retained or its doubled multiple is retained. Let b*=b if present, 2b if missing, and similarly d*. The endpoint-trimmed interval is
```
[a/b+1/(n b*), c/d−1/(n d*)].
```
Any zero strictly outside the chamber has clearance greater than 1/b or 1/d throughout it by integral determinants, so cannot interfere. Adjacent denominators cannot both be missing because holes are even and gcd(b,d)=1.

If one endpoint b is missing, d is odd. An interior zero of an added speed has reduced denominator q=xb+yd, x,y≥1, gcd(x,y)=1. It satisfies q≥b+d≥n+1 (sum odd), and q divides an added even speed <2n, hence q equals that speed. Thus y is even, y≥2, and x=1 (x≥2 would force q>2n). Its leftmost danger point is at distance at most (n+d)/(ndq)<1/(nd) from the retained right endpoint c/d, since q≥b+2d≥n+d+1. Therefore it cannot enter the trimmed interval. Reflection handles a missing right endpoint. This gives the exact nondegenerate closed intervals, whose interiors are strict-safe:
```
for each hole b and each odd d with
n−b<d<2(n−b), d≤n−1, gcd(b,d)=1,
two reflected Farey chambers, each of width (2n−2b−d)/(2n b d).
```
The numerator is odd, hence no missing-endpoint chamber is a singleton.

When neither endpoint is missing, only b+d=n gives a nonempty trim, the singleton mediant with unit numerator modulo n. These ordinary chamber singletons survive exactly when no final speed is divisible by n. Indeed a unit numerator permutes nonzero residues modulo n; if any speed is divisible by n all these times fail. Conversely if none is divisible, each distance is ≥1/n. Every nonunit grid time has reduced denominator q<n and fails because speed q or its retained doubled multiple exists. Thus the complete closed-safe set consists of the above nondegenerate intervals and, if no n-multiple is present, exactly φ(n) isolated unit grid points. They cannot join because every Farey endpoint is unsafe.

## 2. Every legal mask is lonely, including when the grid is blocked

If n≡2 mod4, no doubled even speed is divisible by n: possible new speeds are multiples of4 and less than2n, and n is not a multiple of4. Thus all unit grid witnesses survive.

If n≡0 mod4, the only possible n-multiple is the speed n, introduced exactly when original even speed n/2 is selected. The selected suffix of its doubling chain has a bottom hole b dividing n, with b≤n/2. The odd denominator d=n−b+1 is coprime to b because b divides n; and
```
n−b<d<2(n−b),  d≤n−1.
```
The strict inequalities hold since n−b≥n/2≥2 and b≥2. Thus an eligible Farey interval exists and the mask is strictly lonely even though every unit grid time is blocked.

Consequently every legal mask, for every even n≥4, is lonely at threshold 1/n. It is tight iff every hole has no eligible odd denominator in the interval above. In that tight case it cannot contain an n-multiple, and its entire closed-safe set is exactly the φ(n) unit grid singletons.

## 3. Exact count of tight masks

For each odd-root chain, count the number T(o) of possible suffix bottoms i for which b=2i has no odd d satisfying the eligibility test above. Then the tight legal masks are exactly the independent choices of an empty suffix or one of those T(o) bottoms:
```
#tight masks = ∏_{odd o≤n/2−1} (1+T(o)).
```
The prime case simplifies further, as previously proved, because all bad-hole bottoms must be top labels above p−1. That simplification need not carry over to arbitrary composite n; the chain formula remains exact without it.

For example n=4 has two legal masks; the unchanged AP is tight and the bank {1,3,4} (with n-multiple) is strict by the b=2,d=3 chamber. This is the smallest blocked-grid example. The analytic proof does not require a finite speed census.

No unrestricted speed-bank tightness or Lonely Runner theorem is inferred.