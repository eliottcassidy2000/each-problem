# S31ak — the true limiting cyclotomic ideal is the twelfth-root half-clock, not the seventh roots

[Chronological S31ak](https://github.com/eliottcassidy2000/math/commit/a64ed8834343812b9854299cb3a6c5fe2ec8a452) describes an apparent approach to the 7th-root uniform PGF for consecutive rulers, based on k=8,9,10. The genuine asymptotic is different. In particular a cubic cyclotomic field appearing in a proposed approximation does not establish why LRC remains open.

Let N count empty sectors j=1,...,6 for E_n={0,...,n−1} and t uniform in [0,1). Write P_n(z)=Σ_{j=0}^6 q_j(n) z^j. The [exact rational-window theorem](https://github.com/eliottcassidy2000/each-problem/commit/e7615302f5aeeee0fe789467a75903ae462b134c) gives
q_j(n)=c_j/n+O(n^−2) for j≥1 with (c_1,...,c_6)=(436,368,290,220,150,60)/420.
This error follows directly by bounding each threshold d/i* using n−6≤i*≤n−1, then sorting within each rational window (order is stable for n≥57). Also q_0=1−(127/35)n^−1+O(n^−2). The top mass q_6=1/[7(n−1)] exactly for n≥57.

Normalize R=(q_0/q_6)^(1/6) ∼ (7n)^(1/6), Q_n(z)=P_n(Rz)/q_0. Put ε=n^−1/6. The two extreme coefficients are exactly 1, and for 1≤j≤5 the coefficient a_j=c_j 7^(j/6) ε^(6−j)(1+O(n^−1)). Consequently uniformly on bounded disks,
Q_n(z)=1+z^6+A ε z^5+B ε² z^4+O(ε³),
A=(5/14)7^(5/6), B=(11/21)7^(2/3).
The normalized limiting polynomial is z^6+1, not 1+z+...+z^6. By simple-root continuity, its roots tend to ζ=e^{(2l+1)πi/6}, l=0,...,5. Thus the upper-half Joukowski images converge to √3,0,−√3, not the cubic roots of x³+x²−2x−1. This is an exact asymptotic rejection of the claimed 7-fold limit; it does not rule out the observed finite near-coincidence.

## Marked second-order defect

Expanding at each simple ζ, the unique nearby zero is
z_n=ζ−(A/6)ε + (5A²/72−B/6) ζ^−1 ε²+O(ε³).
Indeed the coefficients of ε and ε² in Q_n(z_n) are 6ζ^5 δ_1+Aζ^5 and 6ζ^5 δ_2+ζ^4(15δ_1²+5Aδ_1+B), respectively. Taylor expansion with nonzero derivative (or Rouché on a radius Cε³ circle about the approximate root) controls the uniform O(ε³) remainder.

Writing w_n=z_n+1/z_n and θ=arg ζ, we get
Im w_n=−(A/6) sin(2θ) ε+O(ε²).
Thus the two outer modes θ=π/6,5π/6 have opposite signs and leading magnitudes A√3/12 times n^−1/6. The middle mode θ=π/2 is more rigid, but not exactly on circle:
|z_n|²=1+(B/3−A²/9)ε²+O(ε³),
Im w_n=(B/3−A²/9) ε²+O(ε³)
       =(19/252)7^(2/3)n^−1/3+O(n^−1/2).
The leading middle-mode term is strictly positive. Therefore all three upper-half images are nonreal for sufficiently large n, with different decay exponents, even though their limiting images are real. The conjugate three have opposite imaginary parts. This is a precise marked version of the earlier circle obstruction at finite k.

More generally if a degree-d probability polynomial has q_0→1 and q_j=c_j/n+O(n^−2) for j≥1 with c_d>0 then mean-radius scaling yields z^d+1; the next coefficient produces a common first-order real displacement of each root by −c_(d−1)c_d^(-(d−1)/d)n^(-1/d)/d. This elementary mechanism can be reused wherever rare nonzero-count tails have common scale and a positive highest mass. Uniform-root ideal requires different coefficient scaling or another normalization; geometry alone cannot supply it.

Three archive lenses: [physical leading cyclotomic residue stratum](https://github.com/eliottcassidy2000/math/commit/0fd060b2c712eab05f4df60cd1f8bbbc20a0d6ee) retains first nonzero coefficient rather than replacing it with a phase; [prime cyclotomic detection versus presentation](https://github.com/eliottcassidy2000/math/commit/7849c3c8ec56af1cf13b21b9c94b1cda2c8fda0c) separates seeing the clock from proving relations; [minimum-tap mixed clock detector](https://github.com/eliottcassidy2000/math/commit/dd2d3c58fb51a405968d037662448fd1ad990e20) retains the right cyclotomic sector before reduction. The peer's [modular O/Z component law](https://github.com/eliottcassidy2000/each-problem/commit/171be01e7859123235f7bc89c17b72bae3f6b54c) has a concealed three-phase register; here the two different asymptotic orders disclose which normalized mode has hidden first-order cancellation. These are mechanistic analogies, not reductions of LRC or Chan–Pak.
