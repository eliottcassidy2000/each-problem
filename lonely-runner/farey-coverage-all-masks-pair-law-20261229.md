# Exact Farey coverage for arbitrary speed masks at clearance 1/Q

For Q≥2 and A⊂{1,…,Q}, let M_A(d) be the least multiple of d in A (∞ if none). Then the safe mass is exactly
```
S_Q(A) = 1 − (2/Q) Σ_(d≤Q) φ(d)/M_A(d)
       + Σ_(d,e≤Q; d+e>Q; gcd(d,e)=1; d,e∈A) (d+e−Q)/(Qde).
```
The final sum is over ordered pairs. This collapses the [return integral](https://github.com/eliottcassidy2000/each-problem/commit/b7e749a9843beffc8460c8eb7006891f966e7879) to singleton and nearest-neighbor weights, even above half deletion.

## Why only primitive neighbors overlap

Each reduced center a/d has radius r=1/(Q M_A(d)), with 0 for an absent center. If two distinct centers have any intervening full Farey center of denominator f≤Q, their distance is at least 1/(df)+1/(fe)≥1/(Qd)+1/(Qe). Thus they cannot overlap in positive length. A triple intersection would contain a non-adjacent pair; use integer translates on the line to handle the circular seam. Adjacent full centers have gap 1/(de). If M_A(d)=kd with k≥2, then d≤Q/k and e≤Q, so their radii sum multiplied by Qde is e/k+d/l≤2Q/k≤Q, with l≥1 for the other multiple (and no overlap at all if either is absent). Therefore positive overlap requires k=l=1, i.e. d,e∈A. Its length is r+s−gap: containment is impossible since the gap ≥|r−s|. There are φ(d) centers of denominator d on the circle (including d=1 at 0); ordered coprime denominator pairs in the Farey triangle index its circular gaps once. Inclusion-exclusion stops at pairs.

## Half and above: closed log/harmonic formula

For A={R+1,…,Q} and R/Q→α∈[1/2,1), put K=⌊1/(1−α)⌋, L=log(1/α), H=Σ_(k≤K)1/k². Then
```
S(α) = 1 + [ −2(H + α/K − αζ(2)) + 2(1−α)L − L² ]/ζ(2).
```
For the singleton sum, split by k=floor(α/x)+1 on x=d/Q. Its scaled totient limit is (1/ζ(2))∫(1/k) dx over x with kx≤1 (use the elementary totient estimate or primitive lattice counting). The integral is (1−α)Σ_(k≤K)1/k² + αΣ_(k>K)1/[k²(k−1)] = H+α/K−αζ(2). The tails are uniformly small by bounding each d≤εQ term using φ(d)≤d and M_A(d)>R. Pair overlap reduces to the whole square [α,1]², up to a null boundary. Primitive pairs have density 1/ζ(2); integration of (x+y−1)/(xy) gives 2(1−α)L−L². At α=1/2 the formula agrees with the [dilogarithm endpoint](https://github.com/eliottcassidy2000/each-problem/commit/3c5ba9a2152ac868a87f8969fc02d1782f30e0cb). Both limiting terms concern physical lengths, not the number of Farey fractions.

## All deletion masks: exactly supermodular

Write D=[Q]∖A. Relative to the no-deletion baseline, each d wins a nonnegative increment in the singleton contribution when the first k multiples are all in D. If m=floor(Q/d), the list weight is 2φ(d)/(Qd k(k+1)) for k<m and 2φ(d)/(Qdm) for k=m (then the center disappears). The overlap correction for a primitive pair is minus its length times 1[d∈D or e∈D]. This is a linear translation plus a *positive* pair-unanimity term. Hence the safe mass is a supermodular set function for all D, not only deletions below half. Equivalently the marginal-charge base polytope extends to a translated Minkowski sum of the multiple-list simplices and the primitive overlap segments, by maximizing each summand using one common coefficient order.

Numerical direct interval-union replay: 2,484 terminal masks through Q=70, tolerance 10⁻¹⁰. The proof applies to arbitrary masks. Archive lenses: [signed near-resonance reduction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21894-L21902) suggests isolating the exact overlap; [named endpoint-owner transfers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47322-L47329) preserve physical endpoint labels; [Pfaffian and cumulant bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68102-L68113) motivates testing where higher-order terms vanish. This is a special clearance for bounded integer-speed masks, not the full Lonely Runner conjecture.
