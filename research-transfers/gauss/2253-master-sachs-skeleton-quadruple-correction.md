# Transfer 2253 — all-order Sachs skeleton and exact quadruple correction

Source https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603 (monad June15 S5). Let N_{r,s,m}(T) count disjoint cycle packs with r odd-length and s even-length cycles occupying m vertices. Then m≡r mod2. Write e_m=[x^(n-m)]det(xI−A). Sachs gives e_m=sum_{r,s}(-1)^(r+s)N_{r,s,m}. The archive's proposed skeleton is
S=1−2e3−2e5+4 sum_{m even,6<=m<=n} e_m.
It is a perfectly valid spectral baseline at every n, and its defect admits an exact transparent classification.

At m=3,5 only a single odd cycle fits, so S agrees with the OCF contribution H. At m odd>=7 S contributes zero. Its residual is precisely sum_{r odd,s=0} 2^r N_{r,0,m} (any mixed odd/even pack has zero contribution to H). At m even>=6, r must be even, and the residual is
sum_{r even,s>=0} [2^r 1{s=0}−4(-1)^s] N_{r,s,m},
omitting the empty pack. Thus pure odd pairs (r=2,s=0) contribute zero defect, pure odd quadruples contribute 16−4=12, pure six-packs contribute64−4=60. Every pack containing even cycles has residual coefficient −4(-1)^s. At m=4 S=H contribution zero and no correction. This proves the all-order decomposition by literal weight and parity, including all mixed supports. For m<=11 there are no pure odd quadruples, so the archived skeleton's original low-order interpretation is exact; at n=12 the additional pure odd correction is exactly 12 times the number of fully covering quadruples of directed triangles. An alternative if desired is to include a new spectral coefficient multiple and thereby change all residual weights, but the baseline above keeps the old coefficients fixed. No assumption that overlaps are independent or that all residuals are necessary for computing a fixed H scalar.

For fixed fugacity t, replace the baseline's coefficients −2 and +4 by −t and +t². The corresponding pure even-number-of-odd-cycles residual becomes t^r−t²; t=−1 or +1 cancels all even pure odd levels, while t=2 weights quadruples nontrivially. This is an exact algebraic reason for part of the sign-damping effect. It does not make I(Ω,±1) spectral, because mixed even-cycle corrections and odd pure levels remain. The preceding graded-rank result shows no nonzero fugacity universally eliminates cospectral differences.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2 — kps-2026-07-06-S36: HYP-4517 -- general resonance ladder M(B+x)=mu*x/(x+rho) = mechanism behind opus spectrum s/(ns+k); k=defect order (pure AP=k=1 edge, defected=k>=2 interior); g
- https://github.com/eliottcassidy2000/math/commit/5b4ab97be70bba7a9b2f1231fb053a1770972221 — death-star-2026-07-19-S59b: THM-1256 -- N=31 REFUTES the band law with a discovery: {1..29,31,120}=4/127 (D=4 slack-1 rung, see-saw 5|3N+2 <=> 5|4N+1); single-far classified N=14..
- https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735 — kind-pasteur-2026-03-06-S23: endpoint parity analysis + 2-path-cover involution
