# Square-root peak excess for every nontrivial positive Collatz cycle

2026-12-25. Independently extending the team peak-three rank-gap proof, the [marked +3280 sector](https://github.com/eliottcassidy2000/each-problem/commit/4578ce02e6960f4d52c581cebddfff37755cb847), and the physical-window entropy distinction. Let x be the minimum and P the maximum of a nontrivial positive shortcut Collatz cycle. Set δ=P−3x. Then δ>0 and
   δ (δ+log₂δ+4) ≥ (125/57)x.
In particular along any hypothetical sequence of such cycles with minima tending to infinity,
   P ≥ 3x+(5√(5/57)−o(1))√x.
The leading constant is sqrt(125/57)≈1.4805. This is an unconditional growing margin, not just another absolute offset, but still no unrestricted cycle exclusion.

## Reducing all order failures to one output inversion
For x≥2000 and 0≤δ/x≤1/25, the prior chart applies. Each entrance is odd, 1 mod3, in [x,Rx], R=(3+δ/x)/2≤38/25. C=10 has state image (3y+1)/4 and E=110 has state image (9y+5)/8. C inputs are 1 mod24 and at least (4x−1)/3. E inputs are 43 mod48 and at most (4P−5)/9. Minimum x is E.

If all E inputs precede all C inputs and all C outputs precede all E outputs, the actual rank rotation and gap-chain proof of the +40 sector applies unchanged: it uses only δ/x≤1/25. It gives D=2^k−3^a<4.928, impossible mod8.

If an E input w is above a C input z, then w−z≥18 by the mod24 marks. Its E output is at least (3x+41)/2, since w≥(4x−1)/3+18. In particular that output is too high to be E (compare the E-input ceiling (4P−5)/9, using δ/x≤1/25). It is therefore C. Its next outcome is (27w+23)/32, which exceeds E(x)=(9x+5)/8 by at least 15. So an input inversion forces an output inversion. We may assume some C outcome q is above u=E(x). These are distinct odd entrances. Their difference obeys
  0<d=q−u≤(3δ−3)/8≤3δ/8.

## Common parity address until the first separating macro
From u and q follow their physical forward orbits until the first differing macro. The time t before this differing macro is finite: two distinct integers cannot share infinitely many parity bits because a length-L parity word determines a residue mod 2^L. At the separating macro both are odd; their first departure bit also agrees, so
  2^(t+1) divides d,   2^t≤3δ/16,   t≤log₂δ.
Let y=T^t(u) and y'=T^t(q), with y'>y, and let a count odd steps during these t common steps. Their difference is (3^a/2^t)d. The common affine expansion has nonnegative intercept, so 3^a/2^t≤y/u≤R·8/9. Hence
  y'−y≤Rδ/3.
At the disagreement one input is E and the other C. The E upper wall and C lower wall from the chart imply
  |y−4x/3|≤max(4δ/9,Rδ/3+1/3)≤38δ/75+1/3.

The orbit from x to y has t+3 steps, a+2 odds. Write r=3^(a+2)/2^(t+3). Every odd addition contributes a multiplicative factor 1+1/(3s) at a physical intermediate s≥x, so
  0≤y−rx≤y(t+3)/(3x)≤38(t+3)/75.
Consequently
  x |r−4/3| ≤ (38/75)(δ+t+4).

But
  |r−4/3|=|3^(a+3)−2^(t+5)|/(24·2^t) ≥5/(24·2^t).
For the lower bound the integer numerator is odd and cannot be ±3 by reduction mod3. It cannot be −1 by reduction mod8 (the negative case would have absolute value 5 or7 mod8). The case +1, 3^A−2^B=1 with B≥5, is impossible: odd A gives v₂(3^A−1)=1, while even A forces 3^(A/2)−1 and 3^(A/2)+1 to be two positive powers of two differing by 2, hence 2 and 4, giving B=3. Thus absolute numerator at least5.

Combine:
  5x ≤24·2^t·(38/75)(δ+t+4)
     ≤(57/25)δ(δ+log₂δ+4).
This is the stated inequality.

For δ/x>1/25 and x≥2000, δ²>x²/625≥(16/5)x>125x/57, so no separate proof is needed. Negative δ is excluded by the existing peak-three theorem. The finite bank x<2000 is covered by the verified +3280 small-input replay (through 81999), or rerun directly. Thus the bound holds for every nontrivial positive cycle.

## Exact interpretation
The proof prices the first separating macro, not the average parity bias. The critical pair u,q is an actual output inversion. This bypasses the need to glue all damaged rank gaps once one inversion has appeared: their common parity prefix cannot be simultaneously too long (distinct integer address) and too short (distance of the homogeneous ratio from the decision wall). One may substitute any certified stronger integer-power separation for the elementary ≥5 numerator bound, but the present theorem needs no transcendence estimate.

The three archival lenses are the first-return isolation register, literal binary input distinction, and the original alternating 9/8 carry staircase. No assertion of an actual nontrivial cycle is made. No bounded peak proof settles the possibility of cycles with P/x separated substantially from three, or divergence.
