# S2952 — exact correlated block equidistribution, not individual fastness
Source https://github.com/eliottcassidy2000/math/commit/08e179447324dcdb8fa99e9ef8dc2e3c6792283c (S74).

Let L be a finite union of safe arcs of a fixed integer core at a threshold T in (0,1/2). Partition the fast runners into finitely many named blocks; in block i, speeds are a_ij k_i+b_ij, fixed integers a_ij>0,b_ij (eventually positive). Define for fixed t
g_i(t)=∫_0^1 prod_j 1[||a_ij z+b_ij t||>=T] dz.
Suppose integer scale tuples along a sequence obey |Σ_i ell_i k_i|→∞ for every nonzero fixed integer vector ell (not merely each k_i→∞). Then the length of times safe for all runners converges exactly to
∫_L prod_i g_i(t) dt.

Proof: map t in the unit circle to (t,k_1t,...,k_bt) in the (b+1)-torus. For any integer frequency (ell0,ell) its Fourier coefficient is 0 unless ell0+Σ ell_i k_i=0, in which case 1. For ell!=0 the assumed escape eliminates equality eventually; for ell=0 nontrivial ell0 has coefficient0. By trigonometric polynomial approximation the induced probability measures converge weakly to Haar. The marked safe event is a finite product of interval tests on integer affine forms; its boundary lies in finitely many hypersurfaces of Haar measure zero. Thus the measure converges to its Haar integral on that torus; Fubini gives the product of block-conditional g_i(t). This is rigorous even when there are exact resonances *within* a block. If the integral is positive, all sufficiently late members of the sequence have a surviving phase. It gives no effective threshold for arbitrary fast tuples.

Two controls: a single block with speeds w,2w has overlap length r when testing the two bad arcs at threshold r<1/4; its safe mass is 1−3r, not (1−2r)^2. If a block comprises w,2w,...,hw and T>1/(h+1), its g is identically zero, since the consecutive-speed maximum is 1/(h+1) by pigeonhole. All speeds diverge but no surviving phase exists. Thus large height alone cannot establish the archive's universal independence heuristic.

For genuinely separated scales k_i with k_(i+1)/k_i→∞ and k_1→∞ the escape condition holds by domination of the last nonzero coefficient; for common scale they belong in the SAME block. Compare the peer's exact common-scale peak and phase formulas: the correlated block integral is the measure analogue, not a competing all-height theorem. No general covering-min or LRC conclusion follows.
