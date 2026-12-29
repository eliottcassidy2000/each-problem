# Common harmonic lifts: exact index one or two

For n≥5 take all primitive integral H1 dual generators of bad deletion cards in labeled triple-bad tournaments with H1(parent)=0. Harmonically project on the card, multiply by m=n−1, and extend by zero. Their span in the integral cycle lattice of K_n is the entire lattice for even n, and the even edge-sum sublattice for odd n. This is for lifts, not residuals.

For the lower containment, use the [blown-up five-site founder](https://github.com/eliottcassidy2000/each-problem/commit/05fe1a4b722759cf932422014486f0d9e63d3beb) with p=n−4,q=1. The card deleting vertex 4 has cyclic module sizes (p+1,1,1). A cochain supported on the arc between singleton modules represents a primitive generator (it annihilates transitive triples and reads one on a directed triangle). Relabeling therefore gives, for any distinct a,b,v, the cleared projection z_v of e_ab on the card missing v. In oriented edge symbols,
```
z_v = (m−2)e_ab − Σ_(x outside {a,b,v})(e_ax−e_bx).
```
Hence z_v−z_w equals plus or minus [abv]−[abw]. Modulo all these differences, all triangle cycles agree up to sign by connectedness of the shared-edge graph of triples. They have order at most two: fix a root r and write T_ab=[r,a,b]. For three distinct a,b,c away from r, the fixed-edge relations give T_ab=T_ac, T_ba=T_bc, T_ca=T_cb. Antisymmetry then gives T_ac=T_bc=−T_ac. Triangle cycles generate the integral cycle lattice. Since each triangle has odd edge sum modulo two and each difference has even edge sum, the quotient has exactly two elements.

For n even, the displayed z_v has odd edge sum, so adjoining it fills the quotient. For n odd, every cleared lift has even edge sum: with f an integral card cochain and D_a=Σ_b f_ab, the lift is m f minus the gradient D_a−D_b. The first summand is even coordinatewise; the second has edge sum (m−1)Σ_a D_a=0 modulo two. Thus the index is exactly one for even n, two for odd n. This answers the integral lift question from the [rational span calculation](https://github.com/eliottcassidy2000/each-problem/commit/70bf8ccef220ffb7a21bffe3985503187831c15a), without an index assertion for either kind of residual lattice.
