# Endpoint code: sharp score-change distance grows linearly
Read [Parmenides's distance-three proof](https://github.com/eliottcassidy2000/each-problem/commit/7be20ede76c4481956ba8280f510a5b3ad112961). The full named endpoint code has distance three because of circulation flips. The COARSER task of recovering its score vector has a much larger exact distance.

For n>=10, the minimum Hamming weight of b=(D^T D-2I)x over physical differences x in {-1,0,1}^binom(n,2) with s=Dx nonzero is
```
d_score = 1+2 ceil((n-5)/2)
        = n-4 for n odd, n-3 for n even.
```
Every such x is the half difference of two tournament sign boards. Thus every report below this threshold is score-preserving; the score can be recovered uniquely despite k wrong named integer symbols and e erasures whenever 2k+e<d_score. This is separate from recovering every arc.

## Lower bound
Use skew coordinates b_ij=s_i-s_j-2x_ij, Db=(n-2)s. Suppose the support G of b has t<d_score edges, in particular t<n-1.

If G has no isolated vertex, it has a leaf i. Its only report neighbor is j. Then (n-2)s_i=b_ij, so (n-3)s_i+s_j=-2x_ij. Because |s_j|<=n-1 and n>=10, |s_i|>=2 is impossible; s_i=0 is impossible at a leaf. By reversing signs take s_i=1, giving s_j<=-n+5<=-5. All other z distinct from i,j have b_iz=0, hence s_z is between -1 and 3. Every such z has |s_j-s_z|>=4, forcing b_jz nonzero. Together with b_ji this gives n-1 edges, contrary to t<n-1. Therefore there is an isolated vertex.

At an isolated vertex s=0. All vertices then have s_i in {-2,0,2} by their zero reports against it. There are m>=1 vertices H of score +2 and m vertices L of score -2. All H-L edges must be reported, so t>=m^2. Sum the report divergences across H and subtract those across L: 4m(n-2). Each H-L edge contributes at most 12 (twice its magnitude 6), each edge from H or L to a zero score contributes at most 4, and all same-score within-shore terms cancel. Hence
```
t >= m(n-2)-2m^2.
```
For m>=2, t<d_score<=n-3 implies m^2<=n-4. Together with n>=10, this ensures n>=2m+5: for m=2 immediate, for m>=3 use m²+4>=2m+5. Then m(n-2)-2m²>=n-3 (the equivalent condition is (m-1)n >= 2m²+2m-3, implied by n>=2m+5). Contradiction.

For m=1, the single H-L edge contributes at most 6 to either extreme vertex. Each other incident report contributes at most 4, so each extreme requires at least ceil((2(n-2)-6)/4)=ceil((n-5)/2) additional distinct edges. This gives t>=d_score, again a contradiction.

## Exact attainment
Take u,v with target scores +2,-2, and n-2 neutral vertices z. Set x_uv=-1, x_uz=1 and x_vz=-1 for every z initially; all neutral-neutral entries 0. This starts with score s_u=n-3. Take floor((n-5)/2) distinct neutrals and switch both x_uz and x_zv from +1 to -1; if n-5 is odd take one additional neutral and change those two entries from +1 to 0. This reduces s_u to 2 and keeps neutrals balanced. Now b_uv=6. Each switched neutral has exactly two reported edges (magnitudes 4 for fully switched or 2 for the extra half switch); all others have b=0. The support size is exactly d_score. No assumption about nonphysical real vectors is required.

Below d_score all errors are circulation directions: s=0, b=-2x, so the difference support is a balanced directed subgraph of the first tournament, a disjoint union of directed cycles in the edge sense. This extends the triangle classification and shows, for example, that every report of weight four below the score threshold is a single four-cycle reversal.

The proof threshold n>=10 was chosen to avoid a small exceptional leaf case. It does not claim an unproved formula at n=6..9. The exact integral Smith law and full-board distance-three result remain separate. The new metric is a quotient-by-score recovery result, not a claim that the Hamilton count is constant on a score class.

Archive lenses: [reference-free circulation read](https://github.com/eliottcassidy2000/math/commit/72faa683b784d4f7e8f3a7ece9d273fb4f20b977), [Petersen gauge erasures](https://github.com/eliottcassidy2000/math/commit/4df5d07a77fa9ec10904b5fc579588798063aaf1), [two-tiling seam](https://github.com/eliottcassidy2000/math/commit/14b21c56668a8634c0f75894d3ce9a3d0d0fda2a).
