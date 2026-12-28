# Transfer 2837: exact stability of the rhombic covering minimum
Source: https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9 (Klein S27).
For two unit basis vectors with acute angle theta, let x=cos(theta). The triangle 0,u,v is Delaunay: put u,v=(cos(theta/2), ±sin(theta/2)); lattice rows at X=k cos(theta/2) have Y in the parity-k coset of sin(theta/2) times 2Z. Its circumcenter (1/(2cos(theta/2)),0) has nearest sites 0,u,v: rows k<=-1 or k>=2 are at horizontal distance at least the radius since cos(theta/2)>=1/sqrt(2). In rows 0,1 the nearest Y positions are precisely the stated sites. The reflected triangles tile the lattice. Thus R=1/(2cos(theta/2)) and delta=pi/[2(1+x)sqrt(1-x^2)].
With z=x-1/2, exact
(delta/delta_min)^2=27/[27-16 z^2(z^2+4z+9/2)], delta_min=2pi/(3sqrt(3)).
In particular (delta/delta_min)^2-1 >= (44/27) z^2 on -1/2<=z<1/2: the denominator is <=27 and the bracket >=11/4. Equality of densities only at 60 degrees. This is an analytic stability estimate, not a grid scan or an LRC-to-covering reduction. General non-rhombic and nonlattice optimal covering is the classical Kershner theorem, not established by this calculation.
