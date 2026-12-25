# S6641: The rational three-puncture degree-four triple case is impossible

Source: [chronological archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/planar_jacobian_triple_gap_unit_equation_20261202/README.md) (base 1939, pinned).

## Transfer

Keep the source's ordered collinear triple cover over algebraically closed fixed-slope coefficients, its three nonconstant gap units δ,zδ,(z−1)δ exact after multiplying by db, and pole growth <= that of b. Suppose deg b=4, genus zero and exactly three punctures over infinity of b. By the archived unit equation bound deg z<=2g+S−2=1, so z is a rational coordinate taking 0,1,∞ at those three punctures. Pole orders of b are (2,1,1); permute the three endpoints (which acts by the six standard fractional-linear maps on z) to place the double pole at z=0. Then
b=B0+A/z²+B/z+C/(z−1)+D z, A C D nonzero,
δ=c z^a(z−1)^b0 with integer a,b0 and c≠0.
The three orders at 0 are a,a+1,a, at 1 they are b0,b0,b0+1, at infinity they are t,t−1,t−1 with t=−a−b0. Pole bounds imply a>=−2,b0>=−1,t>=0. At a simple pole of b a simple zero of a gap gives nonzero residue, so b0 cannot be 0 or 1 and t cannot be 1 or 2. At the double pole, gap order exactly 2 gives a nonzero residue from the leading db term, so a cannot be 1 or 2. These constraints leave only (a,b0)=(-2,-1),(-2,2): if b0=-1 then a<=1 and t=1-a must be 0 or>=3, forcing a=-2 (a=1 forbidden); if b0>=2 then a+b0<=0 forces a=-2,b0=2.

For (-2,-1), (z−1)δ=c z^-2. At z=1 its derivative is −2c, while db has leading term −C dz/(z−1)^2, so the residue is 2cC≠0. For (-2,2), δ=c(1−1/z)^2. At infinity δ db has z^-1 coefficient −2cD≠0, hence residue nonzero there. Both contradict exactness. Thus the first remaining intercept degree four cannot occur in the rational three-puncture case. This does not eliminate four punctures, positive genus, or unrelated node pairs; the planar conjecture remains open.
