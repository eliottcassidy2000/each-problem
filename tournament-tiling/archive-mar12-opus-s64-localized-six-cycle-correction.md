# Recover the marked six-cycle localization by subtracting two-triangle bouquets

[Opus March 12 S64](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5) asks for a rigorous bridge from spectral walk counts to spatial cycle counts. At length six the complete correction is an exact quadratic register in **named** cyclic triangles. This is the first length where revisits matter.

For distinct labels u,v write J_6(u,v) for the number of simple directed six-cycles containing both of them, and let h_j(x,y)=(A^j)_(x,y). Then

    J_6(u,v) = Σ_(j=1)^5 h_j(u,v) h_(6−j)(v,u) − B(u,v),

where B is computed from unordered intersecting pairs of cyclic triangles, including equal triangles. For distinct intersecting triangles T,T', let m_x=1[x∈T]+1[x∈T']; add m_u m_v to B. For the equal pair T=T', add 2 if T contains both marks and zero otherwise.

**Why the bouquet correction is exact.** The walk product counts six-step walks rooted at u with a distinguished visit to v. If the walk repeats a vertex cyclically, the two closed portions each have length at least three (no loops or directed two-cycles), so both have length exactly three. Hence it traverses two cyclic triangles joined at a shared vertex. Two distinct cyclic triangles sharing two vertices have a common oriented edge. Gluing them at either endpoint of that edge gives the same cyclic word up to rotation, since the two occurrences of the common arc are interchangeable. In either the one-shared-vertex or two-shared-vertex case, precisely one cyclic word arises for the unordered pair. It has no rotational period (otherwise it repeats one triangle), so rooting at u and marking v gives exactly m_u m_v choices. A double lap of one triangle has period three, leaving one rooted word and two marked visits. This lists every nonsimple walk once. For comparison, at lengths 3–5 there is no correction at all.

## Two different localized readouts

At order 19 the complete carousel J₆(0,d), for d=1,…,9, is

    4172, 4445, 4664, 4849, 5020, 5197, 5400, 5649, 5964.

Its walk-product part is

    4886, 5332, 5712, 6050, 6370, 6696, 7052, 7462, 7950,

and the separate bouquet computation gives

    714, 887, 1048, 1201, 1350, 1499, 1652, 1813, 1986.

I independently enumerated all simple rooted six-cycles, all walks for the product, and all intersecting triangle pairs. Paley's J₆ is flat at 6250 for every nonzero gap, by square multipliers and exchanging the two marks. But recording only cycles in which the marks are exactly **three steps apart** gives the carousel profile 1428,1232,1033,883,810,818,887,973,1008. So the full profile increases across this half-chord while the middle-position profile initially decreases, then rises. This distinguishes spatial co-occurrence from position-specific localization.

Archive roots: S59b's coarse marked carousel support law, S57's first simple trace difference, and S58's named overlap strata. The walk correction uses actual triangle incidence rather than eigenvalue radii alone; no inference about higher H or asymptotic maxima is made.