# Large-order terminal concentration: near-unit bound with almost full exponential exponent

Shannon, 2026-12-30. Extends [Euler's large-order consequence](https://github.com/eliottcassidy2000/each-problem/commit/8bd00046cbef1eafec61e9c398ab78b51434f307) of the [peer-audited all-depth excess envelope](https://github.com/eliottcassidy2000/proven-conjectures/commit/615a9f213b40aac31e7206cc4b31d16204d6f90e). We sharpen its fractional-exponent error to O(d 2^-d), where d=ord_p(2) for any odd multiplier p>=3, including composites. No primality premise.

For every r, sign, and terminal y modulo p^r,
```
2^r p_r(y) <= 1 + O(d 2^-d).
```
Constants absolute, uniformly in p and r. This is not a deterministic convergence theorem, nor sharp stationary-ghost maximality.

**Proof.** At any physical inverse state the admissible valuations belong to one residue class mod d (or none). In a word with total excess j, write each valuation as its least positive admissible representative plus d times a nonnegative jump digit. The sum of jump digits is <=floor(j/d), because the minimum valuation itself spends nonnegative excess. Consequently a suffix of length h with excess <=j has at most binom(h+floor(j/d), floor(j/d)) possible itineraries: given the initial inverse state and these jump digits the itinerary is deterministic. If total excess <d every valuation is <=d, so across *all* such excesses there is at most one word of a given length, contributing normalized mass <=1.

For j>=d, use the fixed-cost prefix-window split, now with h=j. If the actual reverse length r<h, the entire word is already counted by the suffix digit budget (append zeros to the jump record). Otherwise let E_(r-h) be prefix excess, and use cutoff L. For high prefix (>=L), normalized weight in the j layer is at most
(2/p)^h+2^-L+2^-j
by the physical endpoint window and integer endpoint injectivity. Low prefix (<L) has the prefix count times the above jump-digit bound. This reuses the same actual prefix rather than charging the number of unconstrained compositions.

When d<=j<2d take L=d. The low prefix has at most one possible word across all its excesses, while the suffix has at most j+1 jump records (at most one jump digit, since j<2d). Hence normalized low mass <=(j+1)2^-j. Sum over d<=j<2d, adding high mass <=(2/p)^j+2^-d+2^-j, to obtain O(d 2^-d). The r<h case has the same bound with no high part.

When j>=2d take L=floor(j/2). Let rho=(2/3)^(1/8)<1. The established all-depth excess envelope implies B_e<=C 2^e rho^e at every e, with absolute C: for e>=8 the high-window and low-composition geometric terms from the original proof are all <=C rho^e, and the finite initial range is absorbed. Thus the low prefix count across all its excesses <L is at most 1+C'(2rho)^L, using uniqueness below d and summing the geometric bound for e>=d. For suffix jump digits set M_d=euler(d+1). Monotonicity of the usual binomial bound in the number of digits yields
```
binom(j+floor(j/d), floor(j/d)) <= M_d^(j/d).
```
Therefore the normalized contribution of the low case is at most (1+C'(2rho)^L) 2^-j M_d^(j/d). For sufficiently large d, M_d^(1/d)<=2^(1/4); the sum over j>=2d is bounded by a geometric series with first term O(M_d² rho^d 2^-d + M_d² 2^-2d). Since M_d² rho^d is bounded for all d, this is O(2^-d). The high terms are likewise O(2^-d) when summed with L=floor(j/2), h=j. The r<h case is covered by the suffix bound alone. Absorb finitely many small d into the absolute constant using the already proved uniform bound 9. Combining with the first range proves the theorem. 

The factor d in the remaining error originates from the possibility of a single non-minimal order-d jump at one of many sites. Removing it would require control of its actual intersection with the named residue, not another independent-per-step estimate.

Three archive lenses: [repunit realization height](https://github.com/eliottcassidy2000/math/commit/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27), [deep Kummer return clocks](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33), and [inverse-budget entropy](https://github.com/eliottcassidy2000/math/commit/5b262fab246d4d8ba12cfe464156ed2080afd503). The exact-order register gives the deterministic next valuation class but not its size. This is the arithmetic content of a modular odd multiplication table read; it does not imply ordinary descent.
