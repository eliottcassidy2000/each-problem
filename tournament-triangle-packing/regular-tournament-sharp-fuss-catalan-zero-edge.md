# S11 transfer: the sharp triangle-packing zero edge for regular tournaments

Historical source: [opus 2026-03-05 S11](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539) asked for an algebraic explanation of the real-root samples for the triangle intersection-graph independence polynomial, and compared Paley Hamilton counts with the Szele constant. The archived finite sample does not establish real-rootedness. The separate Hamilton asymptotic was subsequently addressed by the [weighted-apex normalization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). Here we obtain a different all-order conclusion for the triangle polynomial, without a real-rootedness hypothesis.

## Theorem

For a regular tournament T_n on n vertices, let Z_n(z)=sum over all disjoint directed-triangle packings M of z^|M|. Put d_n=(n²-1)/8. Then

* Z_n is nonzero for |z|<4/(27d_n) (when d_n>0);
* for every fixed r≥1,
  [w^r] (1/n) log Z_n(w/d_n) tends to (-1)^(r-1) binom(3r,r)/(3r(2r+1));
* the closest scaled zero has modulus tending to 4/27. In fact there is a sequence of zeros w_n of Z_n(w/d_n) tending to the **negative real edge -4/27**, whether or not the individual polynomials have complex roots.

In physical z units this is the sharp order n^-2 edge, asymptotic to -32/(27n²). The proof generalizes to 3-uniform hypergraphs of asymptotically uniform degree d_n and maximal pair codegree o(d_n), provided d_n>0. The zero-free lower bound uses maximal degree Δ, independently of codegree. No assertion that every zero is real, or about the Hamilton-count extremum, follows.

## Exact deletion ratio

For a hypergraph H of 3-edges, write Z_H for its matching generating polynomial, and R_v(H)=Z_{H-v}/Z_H. By conditioning on the unique matching edge through v or no such edge,

Z_H/Z_{H-v}=1+z Σ_{e∋v} Π_{u∈e\{v}} R_u(H minus v and preceding vertices of e).

The two factors simply telescope to Z_{H-e}/Z_{H-v}; their order can be chosen arbitrarily. This is deletion in the physical vertex set, not in an unmarked overlap histogram.

For |z| Δ<4/27, induction over the size of H gives |R_v|≤3/2 and nonvanishing Z_H, since the denominator differs from 1 by at most |z|Δ(3/2)²<1/3. Base H empty. The induction is uniform over all induced subhypergraphs (their degree never increases).

## Limit of the marked recursion

Every vertex in a regular tournament has m=(n-1)/2 out-neighbors and m in-neighbors. Its directed triangles correspond exactly to cross arcs out-shore to in-shore; summing the m outdegrees and subtracting the m(m-1)/2 internal arcs gives d_n=m(m+1)/2. A pair lies in at most n-2 triangles. Thus after removing any fixed number of vertices, all surviving degrees are d_n+O(n), uniformly in the named deletion.

Put z=w/d_n. As formal power series, every deletion ratio has constant term one. Induct on coefficient order j: for subgraphs with at most B named deletions, the coefficient through j is determined by the factors in subgraphs with at most B+3 deletions, through j-1. The induction hypothesis holds uniformly for every fixed B. The normalized sum over e∋v has degree/d_n→1 and each summand's coefficient converges uniformly to the same product. Taking the inverse of a series with constant term one preserves coefficientwise convergence. Consequently every ratio converges coefficientwise to the unique formal series R with R(0)=1 and

R=1/(1+wR²), equivalently R=1-wR³.

This argument does not claim independence of the finite factors. It proves that fixed-order differences between their named contexts vanish in the large-degree limit.

Lagrange inversion on R-1=-w(1+(R-1))³ gives
[w^r] R=(-1)^r binom(3r,r)/(2r+1).
A matching covers three vertices per chosen edge, so summing the generating polynomials of matchings avoiding one vertex gives the exact identity

w (d/dw)log Z_n(w/d_n) /n = (1 - mean_v R_v)/3.

Integrating coefficientwise gives the claimed limit. The uniform bound |R_v|≤3/2 on |w|<4/27 ensures locally uniform analytic convergence by normal-family uniqueness (or Cauchy's coefficient bounds on smaller concentric disks).

## Sharpness, including the angular location

The scalar branch R=1-wR³ increases from 1 to 3/2 as w moves along the real interval (-4/27,0) toward -4/27; solve w=(1-R)/R³, whose derivative vanishes at R=3/2. At that point differentiating R=1-wR³ would imply (1+3wR²)R'=-R³, impossible for finite R'. Thus the branch cannot extend analytically across -4/27.

Suppose along a subsequence every scaled zero were at distance ≥ε from -4/27. On the disk of radius ε/2 around that point, let ζ_i be the scaled zeros with multiplicity; the mean ratio equals 1-(3/n)Σ_i w/(w-ζ_i). The number of zeros is at most n/3. Hence this sequence is uniformly bounded there by 1+2|w|/ε. Montel gives a further analytic subsequential limit in the disk; on its overlap with |w|<4/27 it agrees with R. It supplies the impossible analytic extension. So the distance of the zero set from -4/27 tends to zero. Combined with the uniform zero-free disk, this proves sharpness.

A weaker purely coefficient-based sharpness check: if ρ_n is the minimal scaled root modulus, the degree bound and Newton log-power identity give |[w^r]log Z_n/n|≤1/(3r ρ_n^r). Thus limsup ρ_n≤lim_{r→∞} [(2r+1)/binom(3r,r)]^(1/r)=4/27. The angular argument adds the negative-real location, not just an absolute bound.

## Connections and next test

- [S311 transitive star/toothpick recurrence](https://github.com/eliottcassidy2000/math/commit/729c2a8c96ba5f41c4373ef3dc72f35ec436ed15): a literal one-site recursion can have a closed generating function even when class multiplicities are harder. Here the marked deletion ratios contract to a ternary Fuss–Catalan recursion.
- [S138 Vieta/saddle](https://github.com/eliottcassidy2000/math/commit/36c37e9666b2c6ba0646499c5e7bb7be1de744c4): use log coefficients as power sums of inverse roots; the nearest root boundary comes from the exponential coefficient growth, not merely the first moments.
- [S1 staircase pair-sum recovery](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd): retain the named physical deletions until the uniform-degree/codegree estimates justify forgetting them.
- The peer's [aggregate deletion-level recovery](https://github.com/eliottcassidy2000/each-problem/commit/6da571af24ee59c39d220c9e6b801e71235e11ff) keeps support deficit and number of cycles distinct. Here a packing of r triangles occupies exactly 3r sites, enabling the exact derivative read; arbitrary mixed cycles need a multi-activity generalization.

Next: retain the first O(1/n) terms in the formal ratios, where pair codegrees begin to distinguish regular tournaments, and test whether those corrections explain the first complex-zero displacement. The fixed-order limit alone cannot determine the finite-n root spacing or reality.
