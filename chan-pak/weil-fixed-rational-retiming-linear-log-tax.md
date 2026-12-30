# Fixed rational reservoir synchronization is linear in bit length

December 30, 2026. Supplemental extension of S318 and the [peer's O(R^(3/2)) refinement](https://github.com/eliottcassidy2000/each-problem/commit/b69ed1aa70c6fc22f8283c48caf2c1649f5813fe) of our [quadratic bound](https://github.com/eliottcassidy2000/each-problem/commit/3d6fbbf39a2cde3de844e6232db54f6fe2377424). AI-assisted proof and exact period-defect sign checks.

For fixed rational a,b, positive distinct h1,h2, fixed integral shift t, bounded E(x) and fixed tolerance L, the number of 0<=x<2^R with x+t>=0 and
```
|a x-h1 K(x)+h2 K(x+t)+b+E(x)|<=L
```
is O(R+1). All constants may depend on the fixed data. This is a count for this restricted two-chart compiler, not spectrum coverage.

By the peer's exact deep carry identity, it suffices to prove the stationary estimate |c x-d K(x)+B|<=L' for fixed rational c,B,d with d!=0, as nonresonant long carry branches are excluded, resonant long carry branches are O(R), and finitely many short carry branches reduce to the stationary case with bounded parity errors. The peer's proof of the deep carry identity is unchanged. In the stationary proof absorb all bounded errors in L'.

## 1. Prefix-defect slope of a rational phase

Put alpha=c/d. Define V(x)=sum_{i>=0} b_i 2^(-i-1) for low-first bits of x and D(x)=K(x)-xV(x). For a word of p bits, even if it has leading zeros, the exact word expression is
```
D= sum_{i=0}^{p-2} b_i b_(i+1)
   - sum_{i=0}^{p-1} sum_{k=0}^i 2^(-k-1) b_i b_(i-k).
```
This follows directly from K recurrence (the adjacent bit adds b_i b_(i+1), and the fractional part of x/2^(i+1) is the second kernel). Changing one bit changes D by a bounded absolute constant: both endpoints of the geometric kernel have summable weights. Boundary truncation of an infinite periodic extension also costs O(1), by summing geometric tails.

If the bits are the first p digits of a fixed non-dyadic rational alpha in (0,1), after a fixed preperiod they have a nonconstant periodic tail of period l. Let C(k) be mean bit product at lag k in that tail and M(k) the fraction of mismatches (M(k)=2[C(0)-C(k)]). Then
```
D=mu p+O(1),
mu=C(1)-sum_{k>=0}2^(-k-1)C(k)
  = -M(1)/2 + sum_{k>=1}2^(-k-2)M(k) < 0.
```
Indeed M(k)<=k M(1) by union bound on k successive mismatches, with strict inequality for k=l since M(l)=0 and M(1)>0. The full geometric sum of k 2^(-k-2) is 1/2. All bounds are uniform in p for the fixed rational phase.

## 2. Count across all shells, not one shell at a time

On 2^u<=x<2^(u+1), use the peer's first cut p=max(0,u-ceil(log2(u+1))), x=2^p z+r. Then z=O(u+1)=O(R+1). The reversed mesh condition implies rev_p(r)=floor(2^p alpha)+delta, with delta an integer from a fixed bounded set. For non-dyadic rational alpha, its ultimately periodic binary expansion has a fixed bound on runs of zeros and ones. Adding any bounded delta to its p-digit truncation therefore modifies only O(1) final digits, uniformly in p (finitely many small p can be handled separately). Thus D(r)=mu p+O(1) by part 1, and r(alpha-V(r))=O(1) because |alpha-V(r)|=O(2^-p).

Write c_p=c 2^p-d rev_p(r). It lies in a fixed bounded interval and, since c,d are fixed rational, in a fixed-denominator rational lattice. Thus c_p takes only finitely many values. By the exact low-block identity,
```
c x-dK(x)+B
 = c_p z-dK(z) + C_p -d tau_p(r)(z mod2),
C_p=c r-d K(r)+B= -d mu p+O(1).
```
Now fix z, delta and one possible c_p. Near equality forces p into an interval of bounded length centered at (c_p z-dK(z))/(d mu), because d mu!=0 and all other errors are uniformly bounded. Each p,delta fixes r exactly. This gives O(1) total x per z (not per shell), hence O(R+1).

## 3. Dyadic rational and outside phases

If alpha is outside [0,1], the approximation K(x)=xV(x)+O(log(x+1)) bounds x absolutely. If alpha is dyadic in [0,1], take a fixed p0>=1 such that alpha 2^p0 is integral and split x=2^p0 z+r. The remaining coefficient divided by d is alpha 2^p0-rev_p0(r), an integer. Outside [0,1] the previous exclusion applies; at zero we require bounded K(z), at one bounded z-K(z).

Bounded K(z): if z>0 has at least two set bits at positions i<j, its K is at least 2^(j-i-1), from the bit-pair expansion. Thus its entire bit span is bounded; it is a power of two times one of finitely many fixed odd words. This gives O(R+1), including single-bit words.

Bounded z-K(z): D0(2w)=w+D0(w), D0(2w+1)=D0(w)+1-(w mod2), where D0(w)=w-K(w)>=0. Strip trailing ones until an even word remains. D0 never increases under stripping, and an even remaining word y obeys D0(y)>=y/2. Hence y lies in a fixed finite bank; appending arbitrary runs of ones gives O(R+1). This also handles the all-one words and zero.

Combining all cases proves the linear bit-length bound. The critical input is fixed rational phase, not arbitrary changing phase or moving-center stationary problem at the original scale. It does not prove a uniform O(R) estimate as the terminal charts themselves grow.

## Exact period sign replay

For reduced alpha=a/q, q odd 3..65, enumerate its binary period, d_k=l M(k). The integer numerator of 4l(2^l-1) mu is 
sum_{k=1}^l d_k 2^(l-k) - 2d_1(2^l-1).
It is negative for all 872 tested a,q (exact integer checks; theorem above supplies all periods).

Three archive lenses: [reversed bidirectional buffer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/BIDIRECTIONAL_RESERVOIR.md) retains the opposite reading order; [readiness guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/READINESS_CHECK.md) shows why a fixed terminal congruence is not independent; [sparse dyadic synchronization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/DYADIC_SWITCH.md) supplies the original native count. The specific peer's second cut was essential, but the periodic defect slope replaces a moving-center count by summation across shells.
