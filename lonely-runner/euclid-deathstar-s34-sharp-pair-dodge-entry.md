# S34: sharp uniform pair-dodge entry and finite suffix transition

Source [THM-938 pair-lift dichotomy](https://github.com/eliottcassidy2000/math/blob/cd44c6a8857bad20e54cbd0e554260e42eba9a35/01-canon/theorems/THM-938-pair-lift-dichotomy-deathstar-S34.md). Pass162 final-index3873. Source uses pair entry normalized length13/7 over its smaller speed, output length1/(14 b), then ratio21 to next single. We replace both fees by explicit continuous interval bounds (not a Lean build).

Let a<=b, x=b/a, rho=1/14. Two runners with arbitrary phases should both be rho-safe on a connected output interval of length R=1/(14b). Work in coordinates scaled by a. If the input length aL>1/2, an output interval exists. Indeed an admissible center is rho-safe for enlarged radii rho+aR/2 and rho+bR/2. The center interval at critical input aL=1/2 has length T=1/2−1/(14x), and the enlarged bad widths are d_a=1/7+1/(14x), d_b=3/14.

For 1<=x<=2, each enlarged grid sees at most one full normalized period in that center interval, because T<1 and xT<1. S30's exact measure bound implies total bad measure in scaled coordinates <=d_a+d_b/x=1/7+2/(7x). Subtract from T to get 5(x−1)/(14x)>=0. For x>=2 use the full-period discrepancy estimate for the second grid: total bad measure <=d_a+d_b T+d_b(1−d_b)/x. Subtract from T to get 1/4−29/(98x)>0. For x>1 this gives a strict uncovered center already at aL=1/2. At x=1 equality of the first bound cannot cover the center interval with the two open bad arcs: each has measure <=half the interval, so a cover of connected interval would require positive overlap (or one arc alone, impossible). Thus aL>=1/2 suffices, including closed safe endpoints. Sharp phase-uniformly at x=1: for any aL<1/2 with nonempty center interval, T<2d_a, the two enlarged bad arcs can be placed to cover it; no interval can be found. If input shorter than R, impossible anyway. This lower example uses freely chosen phases, not necessarily the zero-phase physical runner clocks.

At a cited prefix of j speeds with safe interval L_j=(13−j)/(7(j+1)B), B=w_(j−1), the new pair entry is
    w_j/B >= 7(j+1)/(2(13−j)),
instead of 13(j+1)/(13−j). At j=0 take an arbitrary initial interval.

After the pair, let r=11−j singles remain and first successor speed c=w_(j+2). On a ratio-three suffix, S33's exact backward recurrence gives required R_suf <= (3/7)(1−(2/3)^r)/c, with every internal capacity condition automatic. Hence the pair output 1/(14b) suffices whenever
    c/b >= 6(1−(2/3)^r),
not 21. On a ratio-two suffix, finite horizon gives R_suf<=r/(7c), so require c/b>=2r instead, or use the exact named backward sum. If r=0 there is no successor condition.

This proves an explicit stronger pair-at-dense-position dispatch, relative to cited lower LRC: the residual must fail the reduced entry or the reduced successor test (or not have the stipulated ratio-three/two/exact suffix). It does not discharge every dense triple or B5 supplier. This is a phase-uniform geometry theorem, not a claim that the resulting finite tuple search is already certified.

General method: for any requested R, use the two enlarged widths 2rho+aR and 2rho+bR (must be <=1) on the center interval L−R, with the exact S30 full+fractional-period overlap bounds. This jointly imports downstream required output width instead of pricing a fixed pair width first.

Roots: THM-938 pair dodge, S30 exact window atoms, S33 backward width, S31 killer envelope. Peer S204's exact two-tail first-component punctures similarly test a named physical interval rather than an aggregate density; this is a phase-uniform sufficient criterion and not that stronger source's special AP geometry.
