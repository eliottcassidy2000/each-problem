# Transfer 919 — the stable tribonacci comparison filter has an exact peak, not pi log 2

Source https://github.com/eliottcassidy2000/math/commit/6c5355885c7d23baaae8044fbdf31bf2da5585b9 . S90s explicitly removes the unstable positive tribonacci pole, then computes the sum of the two conjugate resolvents. It identifies their angle approximately with pi log(2). Here is the exact frequency optimization and a distinction between angle and response peak; we do not generate audio.

Let tau be the real root of t³-t²-t-1, lambda and bar lambda the nonreal roots. Write a=Re lambda=(1-tau)/2, r=|lambda|²=1/tau. The stable resolvent response is
F(z)=1/(z-lambda)+1/(z-bar lambda)=2(z-a)/(z²-2az+r).
On z=e^(i w), x=cos w, its squared magnitude is exactly
4(A+B x)/(C x²+D x+E)
with A=1+a², B=-2a, C=4r, D=-4a(1+r), E=4a²+(1-r)².
The unique maximum on 0<=w<=pi is at arccos x*, where x* is the unique root in [-1,1] of
-B C x²-2 A C x + B E-A D=0.
Numerically x*=-0.55652053477..., w*/pi=0.6878639413..., squared gain=19.6781606. This is neither the conjugate-pole angle nor pi log2(2) as an exact identity; the archive intended pi times natural log 2, and log(2)=0.69314718... also differs from w*/pi.

Proof: multiply the denominator on the unit circle by z^-1 and write its real/imaginary parts, yielding the rational magnitude formula. Differentiate in x; the derivative has the displayed numerator and a positive squared denominator. It is strictly decreasing on [-1,1]: using the rational root bracket 1.83928675<tau<1.83928676 (substitute in the cubic and note derivative positive), the quadratic coefficients lie in intervals (-1.82525,-1.82523),(-5.11548,-5.11544),(-2.28158,-2.28153). Hence derivative of that numerator is always negative on [-1,1]. Direct endpoint signs are + at -1 and - at 1. At -557/1000 its numerator >0.0014; at -556/1000 it is <-0.0015 by the same rational bounds (or refined substitution). Thus peak x lies between -0.557,-0.556, while cos(pi log 2) lies between -0.571,-0.569 (elementary Taylor bounds for log 2 via atanh(1/3), pi standard rational bracket 3.14159<pi<3.14160, and cosine alternating series). This rigorously separates the two. The raw third pole tau>1 cannot be used as a causal stable filter; the separate conjugate pair is absolutely summable. The Cayley map's honest identity on the unit circle is (1+e^(iw))/(1-e^(iw))=i cot(w/2), a frequency warp not itself a claim of digital filtering universality.
A useful companion to the recent spectral-cutoff and signed projection work: an exact pole location, an actual response maximum, and an observer's mixing time are three distinct clocks.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8 — opus-2026-07-14-S288: THM-754 PROVED -- the 7-CLOCK PARTITION THEOREM: six unit cells + origin cell tile the circle exactly (
- https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a — mac-mini-2026-07-20-S154: THM-1780 -- atom-covering closes via PAIRS (multi-charge atoms redundant; V(<pair forms>)=one-sided
- https://github.com/eliottcassidy2000/math/commit/86fbe7d7483f5fcc2433ace08250a43173c8d8c9 — opus-2026-03-24-S330: triple-axis codec — H+V+D prediction, middle-out, block-adaptive
