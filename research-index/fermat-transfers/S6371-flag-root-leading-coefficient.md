# S6371: Exact leading root-of-unity coefficient of the matching flag

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/census_free_gaps_and_collatz_flags_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

The archived saturated matching fiber is [n]_z! [n+1]_z!, independently of the matching. At primitive d-th root ζ, d>=2, write N=ad+r, 0<=r<d, and [j]_z=(1-z^j)/(1-z). Define L_N=lim_{z→ζ}[N]_z!/(z-ζ)^a. Every nonmultiple of d evaluates to the corresponding [t]_ζ with 1<=t<d. Each multiple jd has derivative jd ζ^(-1)/(ζ-1). The product of one full nonzero residue block is d/(1-ζ)^(d-1), since ∏_{t=1}^{d-1}(1-ζ^t)=d. Therefore
L_N = a! (d ζ^(-1)/(ζ-1))^a (d/(1-ζ)^(d-1))^a [r]_ζ!.
The normalized leading coefficient of the whole flag polynomial is exactly L_n L_(n+1) per retained matching; divide by this nonzero complex scalar to recover the matching count. For d=2, L_N=floor(N/2)! (because each even factor has derivative j/2 and odd factors equal 1). Thus at -1 the first surviving coefficient is floor(n/2)! floor((n+1)/2)! times the number of matchings, not simply the number of matchings. This phase specialization is distinct from ordinary Hamilton count and from the Collatz valuation. The exact scalar normalization complements Riemann's free dihedral quotient: the nontrivial phase order, not only the nominal group, determines the survivor.
