# Several integer-multiple apex speeds: exact high-threshold chart and equality test

Motivated by Hardy's actual review and extension of [Cauchy's all-integer apex theorem](https://github.com/eliottcassidy2000/each-problem/commit/48fd0ed0de8a81dc14d22d63ad5ee954a5acd53e) in [the coordination thread](https://app.slack.com/archives/C0D0LJ1J6UW/p1798712660557039). This answers the marked multi-apex question directly. Let S={1,...,k-1} union {rk:r in R}, k>=2, R a nonempty finite set of integers >=2. Consider the high threshold h>1/(k+1), delta=1-kh.

## Exact chart

If h>=1/k the safe set is empty: the base k-point orbit has gap at most 1/k, equality forces regular grid, hence all apex speeds vanish. Otherwise every safe time has t=(j±s)/k modulo 1 with gcd(j,k)=1, 0<s<=delta, by the insertion proof (the base gap argument does not depend on which apex is present). If gcd(j,k)>1, some 1<=a<k has aj≡0 mod k and ||at||<=as/k<s<h, contradiction.

For the + sign, let b be the unique 1<=b<k with jb≡-1 mod k. The base minimum equals exactly (1-bs)/k. To check: the phase with residue -1 decreases towards the next integer, giving this value; all residues 2,...,k-2 are at distance >1/k because as<1; residue +1 has distance >=1/k unless k=2, in which case it is also the -1 residue and the same formula holds. Thus h-safe iff 0<s<=delta/b. This is Hardy's exact chart. Each additional apex has phase ||r s||, independent of j and of the sign. Therefore define

    F_R(h) = intersection_{r in R} union_{l>=0} [(l+h)/r,(l+1-h)/r].

The complete high-threshold closed safe set is the union, over units b mod k and both signs with the appropriate j, of s in (0,delta/b] intersection F_R(h), mapped by affine t=(j±s)/k.

For Lebesgue measure, these signed component intervals are disjoint (delta<1/(k+1)). Hence
    mu_h = (2/k) sum_{1<=b<k,gcd(b,k)=1} |[0,delta/b] intersection F_R(h)|.

This is an exact finite interval compiler; no sum over all l is needed beyond l<=r delta. It retains singleton contacts, unlike the measure formula alone.

For EXISTENCE only b=1 is needed! Since every delta/b<=delta, all other charts are nested within the b=1 s-window, which does exist (j=-1 mod k). Thus for every h in this high regime, a witness exists iff [0,delta] intersection F_R(h) is nonempty. In particular all high-threshold maxima can be found by intersecting this finite one-dimensional interval bank, independently of the number of possible unit inverses.

## Sharp equality test at the smallest apex bound

Let r_0=min R, D=k r_0+1. The single-apex theorem bounds M(S)<=r_0/D. Equality holds iff every r in R has cyclic residue distance from 0 modulo D at least r_0, i.e. min(r mod D, D-(r mod D))>=r_0. Indeed the only possible maximizing times are ±r_0/D; at these, kt≡∓1/D and every additional apex distance is ||r/D||. If any fails, compactness gives a strict drop below the smallest-apex upper bound. If all satisfy it the two maximizing times survive and are still unique. This is a literal check on named multipliers, not a pairwise approximation.

The [single-apex theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f320d16785e1c5721ddc20f9ad67d516f3a944b5) was independently reviewed by Hardy and promoted separately. The multi-apex statement is a separate scoped extension; for |R|>1 the usual LRC threshold for the whole bank is smaller than 1/(k+1), hence this high-threshold compiler is not a general LRC result.
