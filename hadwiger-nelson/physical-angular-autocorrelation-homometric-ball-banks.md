# Angular autocorrelation versus indexed gap correlations

Input: [Euler's rational length-eight homometric gap words](https://app.slack.com/archives/C0CR5PHT4LR/p1798839669625689), A={0,1,2,5}, B={0,1,3,4}, indexed on Z/8. Let short half-gap α=arctan(1/10), long β=π/4−α. Both have the same gap histogram and indexed two-symbol correlations; non-dihedral. They do not automatically match physical angles.

## Exact physical separator for these rational lattice banks

For the support h(θ)=max_i cos(θ−θ_i) of a circular direction bank (reflecting directions if needed), on each Voronoi arc h satisfies h''+h=0. At the midpoint between successive normals with full gap 2a, its derivative jumps by 2 sin a. Therefore as a periodic distribution

μ=h''+h=Σ_i 2 sin(a_i) δ_(θ_i+a_i).

If the physical angular autocorrelation C_h(t)=∫ h(s)h(s+t)ds agrees, applying (D²+1)² yields agreement of the weighted point difference measures μ reflected-convolved with μ. But the short gap run lengths are 3,1 for A and 2,2 for B. A has exactly one pair of successive-gap midpoints clockwise separated by 4α, from the three short gaps in its run of three; B has none. Any route containing a long gap between midpoint endpoints contributes at least α+β=π/4>4α, and any route of short gaps contributes an integral multiple of 2α. Thus the atom at 4α has mass 4sin²α=4/101 in A and zero in B. This rigorously distinguishes physical h autocorrelation, even though indexed pair correlations agree.

## A truly physical all-radius homometric collision (not a rational lattice claim)

Take eight equally spaced fixed boundary normals at θ_j=2πj/8, and insert an additional norm-one midpoint direction in each of the four selected sectors using A or B above. Each bank has 12 centers. All are active before extinction. Congruence would preserve the long unsplit gaps and hence the boundary grid up to dihedral symmetry (each long gap's endpoints are grid points); A and B are not dihedrally equivalent.

For each r∈(0,1), the radial function of the actual intersection of unit balls centered at the reflected scaled normals is R_r(θ)=−r h(θ)+sqrt(1−r²+r²h(θ)²). Within a sector, the nearest normal is either a boundary direction or the inserted midpoint in that sector; an external direction cannot be closer than the nearest boundary. Thus for every r the radial function is

R_A(θ)=R_0(θ)+Σ_(j∈A) g_r(θ−θ_j),

with R_0 periodic of period Δ=2π/8, and one fixed local patch g_r supported on [0,Δ]. Likewise for B. The same representation holds for h itself or for any pointwise function F(R_r).

At Fourier modes k not divisible by 8 the baseline term vanishes; the squared amplitude is |ĝ_r(k)|² |Σ_(j∈A)exp(−2πikj/8)|², equal to B by discrete homometry. At multiples of 8 the selected sum is 4 for both, so full coefficients agree. Consequently both physical angular autocorrelations agree for every r, also for any pointwise function of the radial function at that r. The radial distributions (and hence every intersection area) agree as well by equal counts of sector types.

This gives an exact continuous Fourier analogue of named diagram homometry, with no inference from a numerical match. The regular eight-sector grid includes irrational coordinate rotations; a common integral planar equal-radius realization is not asserted. Finding a rational-direction physical autocorrelation collision remains a distinct challenge.
