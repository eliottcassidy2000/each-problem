# Physical runner intersection banks fail at every order ≥4

At fixed clearance 1/4, the [physical three-runner Gram collision](https://github.com/eliottcassidy2000/each-problem/commit/6c246fbe566f9c76aa1bc43a5873d172d0a17f3f) extends to arbitrarily high order: for each k≥4 there are two distinct labeled k-speed lists whose safe-intersection masses coincide on **every proper subset** and differ on the full set. This concerns masses, not existence of a common safe point or a counterexample to Lonely Runner.

Let m≥3, M=2^m, P=4M(M−1), and use fixed speeds
```
1,2,4,…,2^(m−2), M−1, M
```
and one variable speed v≡P/8 (mod P), positive. This gives k=m+2. All these speeds are distinct (v≥P/8>M). For any two different such v, every proper intersection is identical. The full intersection has measure
```
|S_base|/2 + (−1)^(m−1)/(8v),
|S_base| = 2(M/2 − floor(M/3) − 3/4)/(M(M−1)).
```
For k=4 one may use (1,3,4,v), v≡6 mod48, with full mass 1/48+1/(8v). In particular v=6 and 54 give full masses 1/24 and 5/216. The five-speed example (1,2,7,8,v), v≡28 mod224, has full mass 5/224+1/(8v).

**Endpoint calculation.** Let G(t)=1 when {t}∈[1/4,3/4], zero otherwise. For the periodic primitive F(t)=∫₀ᵗ(G(x)−1/2)dx and a fixed base intersection U, integrating the variable row gives
```
∫_U G(vt)dt = |U|/2 + (1/v)Σ_[a,b]⊂U [F(vb)−F(va)].
```
Endpoint values are the same for all v≡P/8 mod P, as every endpoint denominator divides P. The primitive is zero at integers and half-integers. For every power-of-two base row below M and for the M−1 row, v times its endpoints is integral or half-integral: insert the endpoints (odd)/(4s), using P/8=M(M−1)/2. Thus only endpoints of the M row can contribute.

In a cell t=(j+x)/M, a pair of M-row endpoints has x=1/4,3/4. The primitive takes the same value (−1)^j/16 at both for m≥3, as M−1≡−1 mod8. The M−1 row sees x−t modulo 1, so it admits just the right endpoint in the first half of the circle and just the left endpoint in the second half. If the M−1 row is not selected, the two boundary contributions cancel in each cell. A lower dyadic row 2^i is constant in a full cell, and is safe exactly when adjacent cell-address bits b_(i+1),b_(i+2) differ (address j has m bits with b₁ most significant). Consequently if M and M−1 are both selected, the total endpoint sum is
```
(1/16) Σ_accepted addresses (−1)^(b₁+b_m).
```
Any missing adjacent-bit test disconnects the first bit from the last in the path of tests; flipping the first component preserves admissibility and reverses the summand. All proper selections therefore give zero. With every test present there are two alternating addresses, and both have the same sign (−1)^(m−1). For m=2, M=4 the primitive endpoint signs are reversed (M−1≡3 mod8); the two addresses then give +1/8. This gives the four-speed case as well. Closed endpoints do not affect the measure.

For the base measure, in the first half the alternating address is j=floor(M/3) and the intersection window within the cell has right endpoint x=3/4 and left endpoint x=(j+M/4)/(M−1), obtained from x−t=1/4. The second half is its reflection. The displayed formulas follow. Direct integer endpoint arithmetic checked the nonzero boundary and all proper intersections at multiple rungs.

Archive lenses: [apex-locked reduced rows](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23949-L23957) suggest keeping the moving speed marked; [dihedral phase synthesis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48537-L48545) explains pairing first/last-bit signs; [exact-period denominator packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69620-L69628) keep the physical endpoint denominator rather than a generic correlation model.
