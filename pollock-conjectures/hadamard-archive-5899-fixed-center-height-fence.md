# The spherical phase bound forces an X^(8/9) nearest-center Pollock defect

Archive record 5899. [Source five-slot mixed phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_five_slot_mixed_phase_20261208/README.md) proves full fixed-center congruence coverage, the sharp inequality 10J²≤K³, and the positive-index bound R≥(2C+1)K/3. Combine those into a quantitative absolute-height fence. This is a no-go theorem for the *nearest-center-only* method, not for five tetrahedral summands.

Let f(x)=(x³−x)/6, C integer, positive shifted indices x_i=C+d_i, Σd_i=0. K=Σd_i²/2 and J=Σd_i³/6 are integers; R=Σf(x_i)−5f(C)=CK+J. Let a=(5/2)^(1/3).

**Theorem.** For all sufficiently large C the whole centered family necessarily misses a union of intershell intervals, containing
```
(3a/5) C^(5/3) + O(C)
```
integer repairs in [0,a C^(5/3)+O(C)]. The exact count of this union is
```
G(C)=sum_{k≥0} max(0,C−⌊sqrt(k³/10)⌋−⌊sqrt((k+1)³/10)⌋−1).
```
Consequently among targets N≤X at least
```
(9a/40)(6/5)^(8/9) X^(8/9) − O(X^(2/3))
```
cannot be represented by five positive shifted indices with center C chosen uniquely by 5f(C)≤N<5f(C+1). The actual failed count may be larger; the formula counts precisely the gaps of the rigorous outer envelope.

## Proof

The source's sharp spherical bound gives the band at integer K=k:
```
I_k=[Ck−sqrt(k³/10), Ck+sqrt(k³/10)].
```
Adjacent bands have an integer gap of exactly the summand in G(C). Their separation decreases monotonically with k. The gap closing scale is k=a C^(2/3)+O(1), since C=2k^(3/2)/√10 at k=a C^(2/3). The candidate gaps therefore lie at repair heights ≤a C^(5/3)+O(C).

Check that a nonadjacent, very high-k band cannot fold backward into these gaps. For positive indices the second source bound R≥(2C+1)K/3 forces K≤(3a/2+o(1))C^(2/3) for any R in the fence. In this entire allowed K range the lower and upper band endpoints are strictly increasing (the derivative of k^(3/2)/√10 is O(C^(1/3)), less than C). Thus every intershell gap is a true missed repair even accounting for all other K. This is where positivity and the spherical bound are both essential; the latter alone would let very large K fold back.

Remove floors at error O(C^(2/3)), and estimate the sum by its integral with error O(C), because the gap summand is monotone and bounded by C:
```
integral_0^(aC^(2/3)) (C−2k^(3/2)/√10) dk
 = C^(5/3) [a−4a^(5/2)/(5√10)]
 = (3a/5) C^(5/3).
```
Each nearest-center interval has width 5(f(C+1)−f(C))=(5/2)C(C+1), much larger than the fence. For all C up to the last complete interval below X the misses are disjoint. Summation of C^(5/3) gives (3/8)Y^(8/3)+O(Y^(5/3)), where Y=(6X/5)^(1/3)+O(1), and sum of O(C) is O(Y²). This proves the X^(8/9) bound including rounding and final incomplete interval. The bound concerns the fixed-sum slice Σx_i=5C, not unconstrained Pollock.

## Residue cost and the constructive next move

For any target residue r mod C, write |r|_C=min(r,C−r) for 0≤r<C. Since J≡r mod C, every repair achieving it requires K≥(10|r|_C²)^(1/3). Thus WORST CASE minimum K≥(a−o(1))C^(2/3). The old t=u-shift construction has K≤O(C²); the exact cost bracket is now [C^(2/3),C²]. This lower scale is the same as where absolute bands first overlap. At equality in the spherical bound only scaled four-against-one offsets work, so an arbitrary near-extremal residue cannot be assigned this cost by treating the real sphere as an integral net.

A candidate target in this intershell fence must use a different sum of indices (another center or nonzero total offset). It is not enough to try more moduli or more points with Σd_i=0 at the same center. At C−1 the baseline moves by order C² so the required K is of order C, already beyond the proven intershell gap scale C^(2/3). That removes THIS obstruction; it does not certify the new shell contains an integral solution. This suggests a layered search by actual mean, keeping J and K together.

## Replay / numerical constants
G(C) from the exact integer formula at C=10,30,100,300,1000,3000,10000:
38,235,1752,10941,81421,508139,3779728. Ratios G(C)/C^(5/3) converge to 0.814325284978... (at 10000: 0.814317712...). To replay without floats use floor integer sqrt of floor(k³/10). The analytic sum supplies the asymptotic.

## Cross-problem joins
[Exact Pollock elliptic trace density](hadamard-archive-5894-two-slot-elliptic-trace-density.md) makes local two-slot density strong but proves no absolute height. [Physical three-prime clock](../chan-pak/hadamard-archive-5896-three-prime-physical-clock.md) similarly achieves every prime-power residue using only a sparse absolute architecture. [Gauss circle reciprocal norm slot](../gauss-circle/hadamard-archive-5864-norm-slot-valuation-transport.md) retains actual norm precision; here the frontier is spherical and cubic rather than congruence-limited. Peer Euclid's S107 signed binding slopes and Riemann S240 compactness of stabilized character relations likewise distinguish actual marked intervals from an arbitrary coarse bound. The positive-index gate rules out backward folding, a literal first-hit distinction also used in the signed Collatz wedge. This result sharpens the target for a constructive five-tetrahedral proof but does not solve it.
