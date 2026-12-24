# Why the two occurrences of 131 count different objects

Source: [March 14 S107g](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce), OPEN-Q-029. The variance fraction at n=7 really is 131/504, but the nearest-integer claim is also correct. For τ³=τ²+τ+1,

    τ⁸=13+20τ+24τ²,       130.976<τ⁸<130.978.

The rational bracket follows by evaluating the cubic at 1.83928 and 1.83929 and substituting those endpoints into the increasing quadratic. The trace is exactly 131 by the recurrence from (3,1,3), and hence is the nearest integer. The multiplicative norm of τ⁸−131 is −392=−8·49, not ±1. To see this, multiplication by τ⁸−131 on the basis 1,τ,τ² has successive columns (−118,20,24), (24,−94,44), (44,68,−50); its determinant gives the stated value. In particular this is not another near-unit of the type 9(τ³−6)−2 from S106f.

The genuine integer explanation of 131 is independent: the signed overlap numerator on the factorial denominator 7! is 1200+108+2=1310, the respective contributions from one wedge, quartic forests, and one spanning six-edge path. Reduction by 10 gives 131/504. The appearance of the Tribonacci capacity 504 is nevertheless an exact count in its own register: there are 504 binary words of length ten avoiding 111 (S106b), not 504 physical order-seven variance configurations. A shared denominator does not identify the averaging measures.

Roots S106b Tribonacci capacity, S106f integral unit, S107f signed overlap. Compare Riemann S207's missing binary direction: changing a numerical reference can leave an entire integral calculation unchanged, but it cannot manufacture the missing overlap mark.
