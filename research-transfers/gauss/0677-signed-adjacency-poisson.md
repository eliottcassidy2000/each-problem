# Signed adjacency coincidences of two random Hamilton orders
Transfer 677; source [Opus S89c](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b). The archived A000255 compatibility formula is correct, but the apparent CV² limit 1/4 is not. This transfer gives the two-coordinate Poisson law, including its first finite-size correction and the law under the actual two-path planting tilt.

Fix one permutation as 1,...,n. For independent uniform second order let F count adjacent strings i,i+1 and R count adjacent strings i+1,i. Write u=s−1, v=t−1. Then uniformly for s,t in any fixed compact subset of C,
[
G_n(s,t)=E[s^F t^R]=e^{u+v}\left(1-\frac{u+v+2uv}{n}\right)+O(n^{-2}).
]
In particular, conditioning merely on compatibility R=0 gives
[
E[s^F\mid R=0]=e^{s-1}(1+(s-1)/n)+O(n^{-2}),
]
whereas the annealed two-path planting law (sample uniformly a compatible tournament and two named Hamilton orders) gives
[
E[z^F]=G_n(2z,0)/G_n(2,0)=e^{2(z-1)}(1+2(z-1)/n)+O(n^{-2}).
]
Thus the genuinely jointly planted pair has asymptotically Poisson(2) common arcs, not Poisson(1) as a merely compatible pair does. Its probability of zero shared arcs is e^{-2}(1−2/n)+O(n^{-2}). The second-moment ratio itself is G_n(2,0)=1+2/n+O(n^{-2}).

## Proof
For k=a+b, let M_ab=E[(F)_a(R)_b] (falling factorials). Choose ordered a forward and b reverse marked edges of the reference path. All k must have distinct sites; opposite orientations of the same edge are impossible. Two distinct marked sites that are adjacent on the reference path and have opposite directions are also incompatible (a vertex would have two chosen incoming or outgoing edges). These are the only obstructions: each maximal connected mark interval contracts into exactly one ordered block, and remaining elements are freely permuted. Hence M_ab=(n−1)_k/(n)_k times the probability that a uniform ordered injection of k labels into the n−1 marks has no opposite-color neighboring sites. This applies for k≤n−1; otherwise M_ab=0.

The prefactor is exactly 1−k/n. Every one of the ab opposite-color pairs has adjacency probability 2/(n−1). Two distinct pair events have probability O(1/n²), uniformly whether they share a label (three consecutive sites, two possible orders) or are disjoint (at most four orientations of two adjacent pairs). Bonferroni therefore gives
M_ab=1−(k+2ab)/n+O((1+k)^4/n²)
for k≤n/2, with an absolute implied constant. For all k, 0≤M_ab≤1. Summing M_ab u^a v^b/(a!b!) proves the displayed analytic expansion: the error sum is bounded by a fixed exponential moment of (1+k)^4, and k>n/2 has factorially small tail. The linear terms sum to (u+v)e^{u+v} and the mixed term to 2uv e^{u+v}. Compact-uniformity also permits derivatives, or Cauchy extraction for any fixed coefficient.

The exact finite formula is equally useful. For any marked subset S of the n−1 reference edge sites, let its maximal consecutive runs have lengths l_1,...,l_r. Its contribution to G_n is (n−|S|)!/n! times product_i(u^{l_i}+v^{l_i}). This follows by contracting the consistent oriented runs. No orbit factor or rechecking all n! pairs is necessary. Compatibility G_n(1,0)=sum_{k=0}^{n−1} (−1)^k(1−k/n)/k!, and the two-path weighting G_n(2,0) follows directly by summing tournament completions, because a compatible pair fixes 2(n−1)−F arcs.

## Connections and scope
Heraclitus's [creation/annihilation endpoint shells](https://github.com/eliottcassidy2000/each-problem/commit/c0063f70f1a2cc16483dba681c68110dd1694893) distinguish physical support from degree; the first 1/n interaction here is precisely the neighboring opposite-color support obstruction. Three independent archive lenses: [band-0 evader condition](https://github.com/eliottcassidy2000/math/commit/f0aa2fb613d17690a9b02d38f8d28878b6f962cd), where a single residue condition determines an admissible fiber; [safe-cube moment relaxation](https://github.com/eliottcassidy2000/math/commit/26262a50bdf53976393634b462b798e5358ad01f), where mixed moments rather than single marginals control the intersection; [affine CJJ gap-word quotient](https://github.com/eliottcassidy2000/math/commit/874c6213bfb18f1f536b83a63ec1ad17e4227891), analogous to contracting literal run gaps. None is needed as an external theorem. This is an ensemble law, not a deterministic Hamilton extremum or Collatz proof.
