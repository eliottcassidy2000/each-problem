# Punctured 1/12 core: four exact apertures and complete one-tail max

2027-01-02 transfer 2460 (codex June22 S109, index2196). Read actual [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_zeta12_core_dialectic_codex_s109.py) and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_zeta12_core_dialectic_codex_s109.out). The source's zeta −1/12 is the constant term of a regularized positive sum, not a negative speed. Its one-tail q-cover branch proves a lower witness and checks finitely many upper values; the aperture law below gives the all-order upper bound and exact measure, not simply another witness.

Let C={1,...,11,13}, with M(C)=1/12. For any positive integer multiplier bank U, add speeds 12u for u in U. Put B_h(x)=Lebesgue measure of s in [0,x] with ||u s||>=h for every u in U. For 1/14<=h<=1/12 the safe measure is

    (1/6) sum_{b in {5,7,11,13}} B_h((1-12h)/b).

For 1/14<h<=1/12, safety exists exactly when some s in [0,(1-12h)/5] satisfies all these fast inequalities. Multiple tails are not assumed independent.

Proof: the AP core {1,...,11} has exact Farey intervals between adjacent a/b<c/d of order11, namely [(a+h)/b,(c-h)/d]. Other rational endpoints impose weaker inequalities because h<=1/12 and |b-d|<=10. Positive-length gaps have b+d>=12, and for h>1/14 at most13. At sum13 the mediant is a reduced j/13; the speed13 has phase zero there. The largest possible displacement in either half is (1/13-h)/min(b,d), at most 1/13-h. Thus the phase distance of speed13 is at most 1-13h<h, excluding the entire component. At h=1/14 that component can retain at most isolated endpoints; the sum14 components themselves have zero width.

The surviving sum12 gaps have centers 1/12,5/12,7/12,11/12. Let delta=1/12-h. At 5/12,7/12 the half widths are delta/5,delta/7 (the Farey denominators), and speed13 stays within 13 delta/5<=13/420 of its center phase of distance 5/12, strictly safe. At 1/12 the original half widths are delta/1 left and delta/11 right. The speed13 phase there is 1/12, so the left half is clipped exactly to delta/13, the right half remains safe. Reflection gives the same widths at 11/12, in opposite order. At each center all added speeds 12u are at integer phase. Scale displacement by 12 and integrate the same prefix bank; each denominator 5,7,11,13 occurs twice, giving the formula. For strict h>1/14 the largest half is the b=5 one, so all shorter phase prefixes are subsets of it, proving the exact existence statement. No claim that it remains viable for arbitrarily many tails.

For one new integer speed w not already in C, if 12 does not divide w then at t=1/12 the entire row attains 1/12, the upper bound from the AP core. If w=12k, the longest prefix reaches its first fast safe phase exactly when k(1-12h)/5>=h, i.e. h<=k/(12k+5). For k>=3 this value exceeds 1/14, attained on the b=5 half, so it is the exact M. For k=1,2 there is no safety above 1/14, while neither is divisible by 14 and C itself contains no multiple of14, so t=1/14 is safe. Thus all one-tail exact values are
- 1/12 if 12 does not divide w;
- 1/14 if w=12 or 24;
- k/(12k+5) if w=12k, k>=3.
In particular w=84m gives the archived expression exactly; only AP/GW are tight on this fixed punctured core.

For h=1/14 the mass formula is explicit periodic in k via the periodic prefix function g_h(x)=floor(x)(1−2h)+max(0,min(frac(x),1−h)−h), substituting B_h(x)=g_h(kx)/k. Thus safe mass equals (1/(6k)) sum_{b in {5,7,11,13}} g_{1/14}(k/(7b)). The numerator has a linear part and periodic residual with a period 7*lcm(5,7,11,13). This includes zero measure for k=1,2 but is not a global exact-tiler classification.

Replay: 450 exact rational full-circle sweeps versus marked-prefix formula, U={k},{k,k+1},{k,k+2,k+5} for k1..30 at h=1/14,2/27,1/13,2/25,1/12. At every rational danger endpoint (j±h)/v split into intervals, check the intervening midpoint by exact modular fractions and integrate. Repeat on scaled prefixes. All agreed; first seven singleton masses [[1,"0/1"],[2,"0/1"],[3,"1/1260"],[4,"13/5880"],[5,"1/294"],[6,"283/64680"],[7,"563/105105"]].

Connections: [common-phase AP repair mass](https://github.com/eliottcassidy2000/each-problem/commit/64ab06136993ab3178ea1680bf3a68f42fbae882), [named strict component gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The omitted AP speed has been repaired without losing the denominator marks; a one-tail proof becomes a general commensurate prefix transfer.
