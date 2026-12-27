# Frozen normalized inverse powers converge to the unique bounded harmonic profile

The [frozen low-tilt segment certificate](https://github.com/eliottcassidy2000/each-problem/commit/6b8e492c2d18b6d5905c51a6aaff0fc7a098edba) provides a uniform bound on normalized guarded inverse word sums. Inside any such bounded-power interval one can identify the exact limiting harmonic profile, not just construct one discontinuous example.

For unit y in Z_3 define
```
R_z f(y)=sum_{e>=1 legal} z^(e-1) f((2^e y-1)/3).
```
Assume 0<z<z_*<1 and sup_{r,y} R_(z_*)^r 1(y)=C<infty. This applies in the interior of every certified frozen interval. No pointwise positive continuous eigenfunction is assumed.

Let `S` be the finite-word forward-affine orbit of -1: all unit y from which some finite legal inverse word reaches -1. This is countable and dense in the units. It contains no positive integer: the first nondefault forward affine map from -1 gives a nonintegral dyadic rational with odd numerator, and every later forward affine map preserves odd numerator while strictly increasing its denominator exponent. Initial e=1 maps fix -1. Denote by h(y) the sum of z^(total surplus) over first-hit words from y to -1, with h(-1)=1 (empty word). The full negative integer inverse tree of the other branches from -1 is disjoint from S, because a negative integer of magnitude >1 cannot hit -1 in one inverse step, nor at any later step.

## Uniform tail and finite-defect compactness

For every K and horizon r, the total normalized z-weight of words with surplus >K is at most
```
C (z/z_*)^(K+1).
```
Indeed compare word weights at the two tilts. This is the uniform truncation estimate which permits an exact limit rather than relying on finite words with divergent horizon.

For a fixed root y and fixed K, consider the tree of legal words costing at most K surplus. Its branching is finite (only exponents <=K+1 can occur). If it has arbitrarily long words avoiding -1, then by König's lemma it has an infinite path avoiding -1. But an infinite word with finite total surplus is eventually all e=1. A unit allowing infinitely many consecutive e=1 inverse steps must equal -1: each step divides y+1 by 3 and multiplies by 2, so arbitrary run length forces y+1 divisible by every power of 3. Contradiction.

Therefore for any fixed y,K the maximum avoiding horizon under budget K is finite. Combining with the uniform tail, the total z-weight of length-r words from y that do not hit -1 tends to zero as r tends to infinity. This conclusion is pointwise in y, not uniform over all unit roots (arbitrarily long positive representatives of the -1 corridor exist).

Every first-hit word extends to a common larger horizon by using e=1 at -1, and distinct first-hit words give distinct extensions. Thus h<=C everywhere.

## Exact normalized power limit

Put F_r(y)=R_z^r 1(y). At y=-1 the sequence F_r(-1) is nondecreasing: prepend the weight-one e=1 loop to any word of the preceding horizon. It is bounded by C, hence converges to c_z in [1,C].

For any y, decompose F_r(y) by the first hit of -1:
```
F_r(y) = nonhitting_weight_r(y)
       + sum_{first-hit w, |w|<=r} z^surplus(w) F_(r-|w|)(-1).
```
The first term tends to zero. The second converges by dominated convergence of the absolutely summable first-hit weights to c_z h(y). Consequently
```
lim_(r->infty) R_z^r 1(y) = c_z h(y)
```
for every 3-adic unit y. In particular the normalized powers vanish pointwise at every positive integer root (and every root outside S), even though their uniform norm is bounded below by one forever. This reflects the distinction between uniform pressure and fixed-root pressure at a frozen tilt.

## Uniqueness of bounded harmonic functions and a superharmonic decomposition

Let g be any bounded real or complex function satisfying R_z g=g pointwise. Iterating and decomposing by first hit of -1 as above, the contribution of nonhitting paths is bounded by ||g|| times their weight and tends to zero. For a first-hit word the remaining horizon contributes g(-1), by harmonicity. Therefore
```
g(y)=g(-1) h(y)
```
for all y. Thus the full vector space of bounded harmonic functions at the frozen normalized rate is one dimensional, supported on S, not just the nonnegative cone. No regularity assumption is needed. In particular its Haar integral is zero and its normalized positive root restriction is identically zero.

For a bounded nonnegative superharmonic g with R_z g<=g, set d=g-R_z g>=0. Then
```
g = sum_{j=0}^{r-1} R_z^j d + R_z^r g.
```
The last term decreases pointwise, and its limit is bounded harmonic by dominated convergence in the one-step absolutely summable kernel. Call it alpha h, alpha>=0. Passing to the limit yields
```
g(y)=alpha h(y)+sum_{j>=0} R_z^j d(y).
```
This is an exact positive potential/harmonic decomposition; it does not assert that an arbitrary nonnegative d has a finite potential. In particular the negative nondefault descendants of -1 have g=0 by the marked loop constraint. The decomposition characterizes the remaining possible bounded superharmonic contributions as transient potentials, rather than presuming that every such g is supported on S.

The exact density problem at z=3/4 remains different. The [finite-residue critical obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cfba31a987f6444692ffdd19f6f7bdec4c70a1f6) concerns the Haar-preserving operator. Here the uniform frozen growth is represented by a dense countable, singular pointwise eigenfunction, and positive integer points do not belong to its support. The proof makes no claim of ordinary Collatz convergence or of locating the boundary of the freezing phase.
