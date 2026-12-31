# Residue/converse-parity cannot separate tight and loose loneliness (S587)

Actual [S587 source](https://github.com/eliottcassidy2000/math/commit/5bfd341176e3429a06def0e8a1ec632b5ac880f6) correctly records that Rédei's Hamilton path count is odd, and summing over a chiral converse orbit gives an even total while a singleton self-converse orbit gives an odd total. These are statements about tournament classes; the source's further identification of self-converse with the lonely-runner worry-set is not a consequence.

## An exact arbitrarily large fiber collision

Fix n≥3, m=2n−1 and the skew connection set S={1,...,n−1} in Z/m. Its circulant tournament is self-converse via x↦−x. For every positive integer K divisible by m (or by any specified finite register's moduli as well), define the integer runner list
```
V_K=(K+1,K+2,...,K+n−1).
```
The maps from the named runners to Z/m are identical to those for V_0, so their marked circulant tournament, all its automorphism and converse information, all Hamilton path counts and all parity derived from them, are exactly the same. The balanced integer relation lattice is also identical, because coefficient-sum-zero relations are translation invariant. For all these lists gcd=1. But the [exact translated-AP theorem](https://github.com/eliottcassidy2000/each-problem/commit/47f0540224d9c0ec006ec0104b27feb2deced6b7) gives
```
M(V_0)=1/n,
M(V_K)=(K+1)/(2K+n)>1/n  (K>0),
M(V_K)→1/2 as K→∞.
```
Thus even **a fixed self-converse circulant board with the literal named residue chart** has the tight AP representative and infinitely many strictly loose primitive integer representatives with clearance approaching the maximum possible. For n=14 and m=27 the first shifted representative is 28,...,40, with M=28/68=7/17, versus 1/14 at 1,...,13. This is not a claim that every such lifted representative belongs to the source's bounded least-positive transversal bank; it demonstrates exactly why one may not identify that bank's tournament class with a general arithmetic worry-set independent of the lift.

In fact for ANY fixed positive speed list with min A, max B, adding K to every speed gives a witness t=1/(2K+A+B) of clearance at least (K+A)/(2K+A+B), tending to 1/2 (and of course M≤1/2). This remains true preserving any finite collection of fixed congruence moduli by choosing their common multiples. Hence no finite congruence register or translation-blind invariant alone can uniformly decide tightness of arbitrary integer speed lists.

## A genuine parity statement with its necessary hypothesis

For any finite speed list at a fixed rational threshold h, the strict-safe subset of the circle is an open finite union of intervals, invariant under t↦−t by absolute distance. Thus every connected component is either reflection-fixed or paired with its distinct reflected mate. Reflection-fixed components must contain 0 or 1/2: a connected interval invariant under reflection has a fixed point (the open arc is proper because t=0 is never strictly safe). Since 0 never lies in the safe set, at most one component can be reflection-fixed, and it exists precisely if t=1/2 is strictly safe. Therefore, whenever 0<h<1/2,
```
# strict-safe components ≡ 1_{all speeds odd}  (mod 2).
```
Proof of last condition: at t=1/2, distance is 1/2 for odd speeds and 0 for even. This is a genuine geometric parity observer, not a marking of the tournament's converse orbit. It certifies positive-measure safety for all-odd speed sets, while for mixed parity the even count can be zero. It cannot furnish a universal proof because the AP contains even speeds and is tight.

At the weak threshold replace open intervals by closed components, allowing isolated points. The same reflection argument works for h≤1/2 and strict inequality at 0 still excludes it. For all-odd speed lists at h=1/2 the reflection-fixed component may be the singleton 1/2. Thus the parity of all connected weak-safe components is again exactly the all-odd bit. No circular use of Rédei's theorem or of LRC is made.

Archive comparisons: [skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [off-grid aliasing](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d). Compare [S586 multiplier orbit law](https://github.com/eliottcassidy2000/each-problem/commit/70b12e1d1a66d176410edbce9b01678a5a6f8cb3): marked residue orbits are exact, but the actual geometric lift is still indispensable. A useful next target is a parity observer retaining physical phase intervals or local lift constraints rather than only the converse class.
