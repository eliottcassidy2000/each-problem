# 6078 — the next simultaneous 24/25/600 moment and shortest filter

Source: [24/25 signed clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/twenty_four_twenty_five_signed_clocks_20261209/README.md). Further lenses: [220/820 twelve-clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_220_820_log_zeta_twelve_clock_20261209.md), [24/25 Pisano CRT](https://github.com/eliottcassidy2000/math/commit/71d54bd8fc1150df722babf9250f7c039d99db98), and [CM at 19](https://github.com/eliottcassidy2000/math/commit/a44a3bde4cae5590b89ddfcb53f4b537fc43a48c). A literal mixture warning appears in [Shannon's CRT phase transition](https://github.com/eliottcassidy2000/each-problem/commit/fa25bfa29fc77eba993e7c4f561af03e5ab02617).

Let a be an integral finite tap vector with a_1=1, a_2=−B, so b(2)=1−2B for b(m)=Σ_{k|m} k a_k. Require zero exponent means of b(m) against 1, g24, g25, g600, where g24 is 1 on even m and 1/8 on odd m, g25=gcd(m,20)/20, g600=g24*g25.

## Sharp last occupied tap
If the moments Σ k^j a_k vanish for j=0,1,2, the shortest possible last occupied index is 9 for every integer B. For B≥2 the minimum L1 coefficient norm among those shortest filters is 6B−4 when 3|B, and 6B−2 otherwise.

If we require the *additional* moment j=3, the shortest index is exactly 9 when B=4 mod 5 and exactly 11 otherwise. In particular the square rows −5 (B=3) and −9 (B=5) both require index 11, while square row −7 (B=4) has a 9-tap solution.

## Proof of the simultaneous clock equations
Each tap's mean against a clock is a_k times that clock's conditional mean for k|m. Up to index 11 the unweighted and g24 constraints give separate zero sums of odd/even taps. The g25 and g600 difference on odd m separates multiples of 5 from other odd slots, hence a5=0. Explicitly, conditional g25 on an odd m divisible by an odd k has expectation 1.8/20 for 5∤k, 5/20 for 5|k; the conditional fraction of odd m given k|m is 1/2. The odd g25 contribution then vanishes. On even slots the conditional g25 means for k=2,6; 4,8; 10 are 27/100,36/100,75/100 respectively, by the independent 2 and 5 clocks. Thus writing a10=3t, we must have a2+a6=13t and a4+a8=−16t, from the zero even sum and 3(a4+a8)+16a10=0. Conversely all these conditions suffice.

Set c=a9, w=a11 (missing taps are zero). The zero odd sum determines a3. Solving first and second moments gives the complete integral chart:
- a=(1,−B,a3,a4,0,B+13t,a7,−16t−a4,c,3t,w)
- a7=2−2B−2t+2w
- 2a4=3−2B+3c−14t+8w
- a3=−1−a7−c−w.

Hence c is odd, excluding support ending before 9. At length 9, t=w=0 and any odd c works. If B≥2, its L1 norm is 4B−1+|2B−3−c|+|c|+|3c+3−2B|. The middle pair is at least 2B−3. Choose the odd c nearest (2B−3)/3 within [0,2B−3]; the last absolute value is 0 when 3|B, 2 otherwise, and this is the minimum among all odd c. This proves the sharp norm.

The third moment of the chart is −66+24B+30c+120t+144w. Vanishing is exactly 5c+20t+24w=11−4B. If w=0 (all indices ≤10) it requires B=4 mod 5. In that case choose t=0, c=(11−4B)/5, automatically odd. Otherwise choose any w≡4−B mod5, t=0, c=(11−4B−24w)/5, automatically odd. This yields exact shortest index 11.

## Controls
B=3: (1,−3,5,−5,0,3,−2,5,−5,0,1).
B=4: (1,−4,6,−4,0,4,−6,4,−1).
B=5: (1,−5,7,−3,0,5,−10,3,3,0,−1).
For B=1,2,3,4,5,6,9 direct integer summation over period 27,720 verified all four moments and all four clock means (use integer numerators 1,8g24,20g25,160g600). At B=3 the shortest 9-index second-moment filter has L1=14; at B=5 the archived 9-index filter has the optimal L1=28. All such refinements preserve the specified square row but not the full distribution of prime eligibility or analytic remainder. This is a finite filter theorem; no new RH proof or conditional error estimate is claimed.
