# Sharp first covering overtaking: diameter 29, height 31

Archive receipt 474, index 2756, Klein S89 [source](https://github.com/eliottcassidy2000/math/commit/a877afe0f90b5b4b6ed1c9ef74a5a77e5ac01c4b). The source formally proved diameter ≤28 excludes all concave knots in the final window, and found larger covering counterexamples. It also independently corrected the earlier S88 half-Farey mistake to 2/29, consistent with [transfer 472](https://github.com/eliottcassidy2000/each-problem/commit/1abe25045c5ab1a3249080a27b4e3bce1461a947). The new result is the sharp first diameter and maximum speed for a genuine covering bank with negative net slope jump.

For a 13-speed set S of distinct positive integers satisfying each divisibility pin q=2,...,14, define Λ_S(r)=meas{t: min ||vt||≥r}. Among such sets with a downward kink of Λ_S at r∈(1/15,1/14), the minimum possible diameter is 29 and the minimum possible maximum speed is 31. Both are attained by

S={2,3,4,5,6,8,9,10,11,12,13,14,31}.

The exact downward jump at r=2/29 on this bank is −29/31.

## 1. Rigidity below the physical cutoff

A finite lower envelope of tents min ||vt|| is piecewise linear in t. Each monotone linear piece of slope s contributes an affine change −1/|s| to the safe-mass derivative for radii in its value range. A local peak causes an upward jump (its two pieces disappear as height is exceeded); a local trough gives a downward jump, but there are no positive-height troughs: at such a point the active tents are linear or have downward corners only. At a positive-height monotone switch, the lower envelope's slope decreases as t increases (or its reflected counterpart); a downward jump can only arise from two equal-sign affine rays crossing at height d/(w−v). Here d is an integer and w,v are positive distinct present speeds. Thus 14d<w−v<15d. d=1 impossible, and d≥2 implies w−v≥29. That proves the general diameter cutoff and matches the archive arithmetic lemma.

If max S≤30, the only possible same-side switching pair is {1,30} and r=2/29. At the crossing t=2/29 or its reflection (the unit speed determines both phases), every covering bank must contain a multiple of 14. If 14 is present then its value is 1/29 at this phase, so the crossing is submerged. If 14 is absent then 28 must be present, and its distance at t=2/29 equals 2/29 with negative derivative −28, while speeds 1,30 have positive derivatives. In the first case no switch is exposed. In the second case an exposed crossing is a local peak rather than a monotone switch and contributes a nonnegative jump. At the reflection the same argument applies. No other same-side pair can contribute a downward jump at any height in the final window. Therefore no covering bank with max S≤30 has negative net jump.

## 2. The sharp covering witness

The displayed S contains multiples of every q=2,...,14: respectively 2,3,4,5,6,14,8,9,10,11,12,13,14. Its diameter is 29 and max speed 31. At t=1/29 (and the reflection), the only binding speeds at height 2/29 are 2 and 31. They have the same positive phase derivative; the lower envelope switches from slope 31 to slope 2. Hence the contribution to the radius-derivative jump is −(1/2−1/31), doubled by reflection.

There are no simultaneous cancellations. At r=2/29 a peak arising from opposite-sign rays would require u+v a multiple of 29; with the given speeds the only possibilities are 29 or 58. Neither occurs: small speeds sum to ≤27, and 31 plus any small speed ranges from 33 to 45. Nor is a tent peak of height 1/2 involved. Therefore the net jump is exactly −2(1/2−1/31)=−29/31.

Exact interval-union replay:
* Λ(2/29)=858287/10798788;
* left derivative −11631341/5585580;
* right derivative −16856561/5585580;
* difference −29/31.
At r=2/29±1/10⁶ merge all clipped danger intervals using integer endpoints [(kq−p)L/(vq),(kq+p)L/(vq)] for r=p/q and L=q·lcm(S). The next possible distinct rational endpoint-order-change radius has denominator at most 62, hence is ≥1/(29·62) away. The one-sided difference quotients are exact.

## 3. Source polygon partition and actual transfer

S89's other proof is the polygon-partition DMNR statement: a partition of Z/N into residue classes of distinct moduli dividing N is impossible, by summing a primitive q_max-root character. The same argument works for a divisibility-maximal modulus Q (not necessarily largest numerically). Only classes whose moduli are multiples of Q survive; maximality leaves just Q. Thus the residue representatives of the maximum-Q classes form a vanishing set of distinct Q-th roots. In particular if exactly two survive, Q is even and their residues differ by Q/2, so the two classes merge into a class modulo Q/2. If exactly three survive, the roots form an equilateral triangle by the unit-circle sum-zero geometry, Q is divisible by three and they merge to one class modulo Q/3. For Q=p^a the cyclotomic polynomial Φ_Q(X)=1+X^{Q/p}+...+X^{(p−1)Q/p}; any 0/1 residue polynomial of degree<Q vanishing at a primitive Q-th root is a multiple with quotient of degree<Q/p, so the selected residues are a disjoint union of p-orbits and merge in named p-cycles. This is a literal finite boundary rigidity (class marks retained), not a claim about all continuous runner covers. The source reports its original DMNR Lean module built sorry-free; this transfer independently proves the elementary polynomial extension, not a new kernel replay.

No LRC proof follows. The sharp obstruction establishes that the K=0 final-window argument genuinely breaks at the first allowed difference, even in a primitive covering set with nearly minimal height.
