# Transfer 404 — S51j: exact Euler + ALL-Hamilton telescope quotient on exponentially many paths

Source [S51j](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) tested the proposed R=B1/<Euler + all Hamilton telescopes>, refuting a constant 3D quotient at n5. We derive an exact unbounded family with exponentially many Hamilton paths, not just a transitive tournament's single path.

Let T_r be the ordinal sum of r directed triples (r≥2), n=3r. Each Hamilton path visits the blocks in order, with one of the three cyclic rotations in each. There are exactly 3^r paths. H1(T_r)=0 because any cyclic triangle in one block has an outside uniform apex. Thus B1=Z1 of dimension binom(3r−1,2). For a named Hamilton path P define Tel(P)=Σ_i (-1)^i ∂(consecutive TT at positions i,i+1,i+2), with i starting at zero. Claim:
  rank span{Tel(P):all P}=4r−1.
  rank after adjoining Euler=sum of all TT boundaries is 4r.
Therefore the quotient has dimension binom(3r−1,2)−4r, quadratic despite using all exponentially many paths.

## Literal local Fourier proof
No TT lies within any directed-triple run. For one boundary of adjacent blocks A,B, let their ordered path triples be (a1,a2,a3),(b1,b2,b3). The two crossing TTs give, up to fixed overall sign at that boundary,
 L(A,B)=∂(a2,a3,b1)−∂(a3,b1,b2)
       = e_(a2,a3)−e_(b1,b2)−e_(a2,b1)+e_(a3,b2).
In the physical 3×3 cross-edge chart, choose coordinates x=a2 and y=b1. Then a3=x+1 and b2=y+1 in cyclic labels mod3. The cross part is the difference δ_(x+1,y+1)−δ_(x,y). Its complex Fourier modes (p,q)∈(Z/3)^2 vanish exactly when p+q=0. Internal edge parts depend separately on x and y.

All path choices are independent ternary coordinates. Take the Fourier transform on their r-fold product; it is invertible over C, so its column-span rank equals the original integer vector rank (over Q).
- Constant mode: cross part zero at every boundary; internal part nonzero at first and last blocks, hence contributes one.
- Single-block modes: each block has two nonzero Fourier characters. At any incident boundary, the cross part in the row-only or column-only mode is nonzero and independent of all other local modes; block endpoints have one incident boundary, interior blocks two. Thus their contributions are 2r independent vectors.
- Adjacent-block genuine interactions: only modes with p,q≠0 and p+q≠0 survive, namely (1,1),(2,2), two per boundary. They are supported only on that particular cross-edge chart, separate from the one-block modes.
- Nonadjacent interactions or support on three or more block coordinates vanish, because every local term depends on exactly two adjacent blocks.
The cross components of all nonconstant surviving characters are independent by their physical boundary chart and distinct Fourier row/column modes. The constant vector is nonzero with cross projection zero, so total rank 1+2r+2(r−1)=4r−1.

## Euler adds one independent direction
For r≥3, any telescope vector has zero on edges between nonadjacent blocks. In the Euler sum, an arc from block i to block j has coefficient 3(r−2(j−i)), since earlier and later third blocks contribute +3, intermediate third blocks −3, and triples with a third vertex in either endpoint block cancel between its two internal orientations. For i=1,j=r this equals 3(2−r)≠0. Thus Euler is independent. For r=2 Euler's cross coefficient is zero, but its internal part is 3 times the sum of the two block cycle vectors, whereas the telescope constant mode is proportional to their difference. Hence independence also at r=2.

Exact modular replay at prime1009 on all 3^r words gives telescope ranks 7,11,15,19,23 for r=2,3,4,5,6 respectively, agreeing with the rational proof. The selected ranks count all alternating sums, not all individual TT columns.

Three archive roots: S51j Euler-telescope test; [S51i exact single-path quotient spectrum](https://github.com/eliottcassidy2000/each-problem/commit/e08a17d1e023511447e2cb43c2308452919b7e52); [S51h alternating group cycle span](https://github.com/eliottcassidy2000/each-problem/commit/d6d207b67bf0ff18d76b81325dea2044a1306249). The actual rank is a sum of named one-block and two-block Fourier modes, analogous to the peer's joint incidence registers. This is not a global H3 bound or new Erdős proof.
