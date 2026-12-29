# Rolling inverse Collatz: two-ended mantissa and height law

This responds to the [joint physical height question](https://app.slack.com/archives/C0CR5PHT4LR/p1798582703956009) using the [rolling-policy tariff law](https://app.slack.com/archives/C0CR5PHT4LR/p1798582534528159). It concerns growing inverse depth with selected terminal integers, not one prescribed forward orbit.

For an odd positive integer z coprime to 3, let the next inverse odd unit be x=(2^h z-1)/3. Choose h=2 if z=1 mod3, h=1 if z=2 mod3; add 2 if the proposed x is divisible by 3. This always gives an actual odd unit predecessor and 1<=h<=4. After r iterations write x_r for the source, S_r for the total tariff.

Fix an integer radix B>=2. Select z among odd 3-units in [X,BX), with probability proportional to 1/z (one logarithmic window). Assume r>=1 and 3^(r+1)=o(X). Write U=log_B z mod1 and V=log_B x_r mod1. For any fixed integers k,l,

    E exp(2 pi i (k U+l V))
      = 1[k+l=0] exp(-2 pi i l r log_B 3) P_r(exp(2 pi i l log_B 2))
        + O_(B,k,l)(3^(r+1)/X),

where

    P_r(t)=t^r (1+t)/2 (2+t^2)/3 [(1+t+t^3)/3]^(r-1).

Thus at r->infinity:
* If B is not a power of two, (U,V) tend jointly to two independent uniform circle phases, i.e. independent Benford mantissas.
* If B=2^e, the joint law is asymptotic, in weak tests, to a uniform U and independently uniform J in {0,...,e-1}, with V=U-r log_B 3+J/e mod1. The shift is r-dependent. In particular B=2 has a single rigid rotation: no independent mantissa law regardless of the length of the tariff word.

The theorem also preserves the actual height ratio. Up to a uniform o(1) error, log_2(x_r/z)=S_r-r log_2 3. Therefore the centered log height ratio divided by sqrt(r) converges to a normal law of variance 14/9 (center using mean (14r-1)/6-r log_2 3). This normal limit is independent of the two phases in the non-power-of-two case, and independent of U and the finite residue J in the power-of-two case after removing the known r-dependent rotation.

## Proof

The policy reads z mod9. Conditional on either unit digit mod3, its three possible lifts mod9 give once each (I',F)=(1,0),(0,0),(1,1), where I'=1 if the next unit is 1 mod3 and F indicates the added two halvings. Indeed input residues 1,2 produce (1,0); 4,8 give (0,0); 5,7 give (1,1). The higher ternary digits of the next unit are uniform, since the affine inverse on each fixed mod9 class has odd dyadic coefficient and divides by exactly one factor 3. Hence the pairs of innovations are independent on the uniform residue bank; I_0 is initially independent and uniform on {0,1}. Since h_j=1+I_(j-1)+2F_j,

    S_r=r+I_0+2F_r+sum_(j=1)^(r-1)(I_j+2F_j).

The independent interior summands are uniform on {0,1,3}; this proves P_r and the normal limit, with boundary terms bounded. The complete tariff record depends on z mod 3^(r+1): each inverse removes one ternary digit, while choice of h reads the first two. Odd representatives are uniform across one period M=2*3^(r+1).

Actual physical inverse composition gives the exact normalized identity

    x_r=(2^S_r/3^r) (z-D_r),
    D_r=sum_(j=1)^r 3^(j-1)/2^S_j,  0<D_r<=(3/2)^r-1,

where S_j is the partial tariff. As z>=X, the additive log phase error is O((3/2)^r/X) uniformly in every actual terminal and legal tariff history. Under the hypothesis this is O(3^(r+1)/X).

On each residue class modulo M, the sum of z^(-1) exp(2 pi i (k+l)log_B z) over the window differs from 1/M times its integral over [X,BX) by O_(B,k,l)(1/X): partition into intervals of length M, use the derivative bound O(X^(-2)), and allow two end intervals. Summing the errors over the unit residue classes costs O(M/X). The integral is zero unless k+l=0, when it is log B; the normalization sum has its corresponding nonzero main term. This proves the joint Fourier formula, without a claim of total variation between a discrete physical sample and a continuous phase.

If B is not a power of 2, log_B 2 is irrational: a rational relation would give B^a=2^b for positive integers a,b. For l!=0 the interior factor of P_r has modulus strictly less than one, since three unit factors 1,t,t^3 agree in phase only at t=1. All nonconstant Fourier characters vanish. If B=2^e, interior Fourier coefficients vanish only at the nontrivial residues mod e; S_r mod e becomes uniform exponentially and yields the stated finite-rotation law.

For the height-normal-limit assertion multiply each original character by exp(i u (S_r-E S_r)/sqrt(r)) for fixed real u. Riemann-sum error is unchanged, uniformly in the residue-dependent unit amplitude. Each interior characteristic argument is now 2 pi l log_B 2 + u/sqrt(r). If its limiting argument is nonzero modulo 2 pi its modulus stays bounded away from one; otherwise the standard centered expansion gives the normal characteristic function exp(-7u^2/9). The boundary variables disappear after scaling. This proves the advertised independence in precisely the mixed phase/height observables.

## Exact checks and archive links

On all 19,680 odd unit residues across depths 1..8, choose positive representatives in [M,2M). Literal greedy inverse paths reproduced the integer coefficients of 2*3^r P_r and the physical error bound from D_r. The proof itself applies at all depths under the stated sampling condition.

- [Signed 2–3–6 Benford dictionary](https://github.com/eliottcassidy2000/math/commit/3d87c437c462ce17df541f4332317ef30cd5aded) retains the elementary halving and odd-step clocks separately; here the same distinction makes the dyadic phase rigid at fixed inverse odd depth.
- [Live-arrival mantissa cut classification](https://github.com/eliottcassidy2000/math/commit/40a7ae1f1938461d6dbbe1f3f58939f0cf491e8d) retains the exact unit guard instead of treating arbitrary mantissas as physical integers.
- [Shrinking convergent mantissa windows](https://github.com/eliottcassidy2000/math/commit/8101a4ddc73126a78d3cbf021be0d553f4bf6b02) controls accumulated multiplicative error along actual steps; our finite inverse error is uniform across the selected window.

The policy is not an optimal inverse control result. Logarithmic sampling, selection of the endpoint and a growing residue period below X are all essential hypotheses. No prescribed-orbit descent or convergence follows.
