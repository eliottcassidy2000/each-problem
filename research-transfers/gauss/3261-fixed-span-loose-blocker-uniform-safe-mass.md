# S29: an explicit safe-measure floor despite unbounded rational denominator

Archive https://github.com/eliottcassidy2000/math/commit/004d06be589e2af64e883c990a9b532525ac2513 (S29 correction: lcm-packed families loose, denominator obstruction does not itself obstruct positive measure). Numerical margin 0.111 for sampled compressed families is not a proven global margin.

Let velocities be M+d_i with 0<=d_i<=D (D>=1, M positive). Set w=1-2h>0 for h in (0,1/2), a=w/(2D). On 0<=t<=a, the slow offsets d_i t lie between 0 and w/2. If {Mt} belongs to (h,h+w/2), then every speed phase lies strictly in (h,1-h), up to endpoints of measure zero. Each full period of Mt in [0,a] contributes w/(2M); at least floor(Ma) such periods exist. Reflection of t about 1/2 supplies a disjoint second copy except endpoints. Therefore
  measure{t:C(t)>h} >= (w/M) floor(Mw/(2D)) >= w²/(2D)-w/M.
At t=1/(2M+D), C(t)>=M/(2M+D), which tends to 1/2 for fixed D. So these banks have not merely positive but uniform safe mass and uniform peak clearance in the large-scale limit.

For the explicit consecutive primitive CRT bank from transfers3258–3259, D=12, M may be arbitrarily large while all denominators <=Q targeted by divisibility, and named free primes aligned to residues 1..13. Thus finite denominator invisibility is compatible with the explicit safe-measure floor above. At h=1/14, the limiting lower floor is (6/7)^2/24=3/98, not a numerical heuristic. The S28 Fourier transfer predicts logarithmic prime witnesses under this uniform margin, despite the failure of a fixed census. No assertion that all wide-compressed banks have the same margin.

Connection to the ongoing #1111 near-forest approximation: a positive small-error budget does not certify a zero-error combinatorial witness; conversely absence from a shallow test family does not establish absence from a physical continuous set.