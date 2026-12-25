# Erdős #142: exact shared-cover saturation on an exterior strip

The signed-power route in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) still needs actual extremizer information. This extends the [path/square blocker weights](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) and the [fixed-budget liberation test](https://github.com/eliottcassidy2000/each-problem/commit/cecb0b9b040f55e8f92f8621d43c3e1c128c3514) in a one-sided physical geometry.

Let A⊂[0,N) be 3-AP-free, J=[N+H,N+2H), and Δ=r₃(N+2H)−|A|. For x∈J let G_x be the graph of old pairs in A that form a 3-AP with x. Here all old sites are on one side of x, so offsets can only be related by doubling (opposite signs are absent); the components are paths, with no square. For a deletion set D⊂A let U_D be the sites x∈J whose graphs D covers.

## Exact exchange budget and sharp unit cases

For any B⊂J that is 3-AP-free, let τ(B) be the minimum vertex-cover number of the union of the G_x for x∈B, on the original A. Then
`|B|−τ(B)≤Δ,`
and the largest gain among exchanges from A into this strip is exactly the maximum of the left side. The geometric point is that two new sites cannot make a 3-AP with an old site: the old site would be the smallest, and for distinct x<y in J one has 2x−y≥N+1. The remaining mixed APs are precisely the named old-pair graphs, so covering their union is sufficient as well as necessary.

Equivalently, every 3-AP-free subset of U_D has size at most Δ+|D|. If Δ=0, any one deletion frees at most one exterior site, because any two new sites already form a 3-AP-free set. Thus the sets of available one-deletion owners for distinct candidates in this strip are pairwise disjoint at a plateau. This is far stronger in this geometry than a generic deletion bound in terms of r₃(H). With Δ+|D|=2, at most three sites are free and a three-site free set is itself an AP: four points always include a nonprogression triple (if the first three form an AP, the first, second and fourth do not). The unit bound is sharp: N=5, H=1, A={0,1,3,4}, D={0}; r₃(5)=r₃(7)=4, and x=6 is freed. Exact enumeration checked 4,843 maximum-set/deletion panels with N+2H≤16 and |D|≤2.

## Shell ledger and a scale-free bound

A translate of an extremal set in [0,H) inside Z/(2H) is cyclically 3-AP-free: every original nonzero discrepancy has absolute value <2H, and translation preserves the cyclic test. Average its overlap with U_D. This gives
`|U_D| r₃(H)/(2H) ≤ Δ+|D|.`
In particular, for any random deletion law (no independence needed), (r₃(H)/(2H))Σ_(x∈J) Pr(D covers G_x)≤Δ+E|D|. Product deletion turns each probability into the existing named path factor; the upper budget is actual extremality, not a scalar surrogate. It also bounds the number of singleton-cover locations reachable from a small owner bank. Opposite strips cannot be freely combined: two new points on opposite sides can have an old midpoint.

There is also a bound independent of H:
`|U_D| ≤ C m exp(C sqrt(log(2m))),quad m=Δ+|D|≥1.`
Indeed every set U of L integers has a 3-AP-free subset of size ≥c L exp(−C sqrt(log(2L))). For a short direct proof, set M=ceil((L+1)^3), take a Behrend-size AP-free residue set in [0,floor(M/2)) modulo M, and choose t,s independently uniformly modulo 1. Keep u if tu+s lies in one of the chosen little arcs centered at j/M, each of length 1/(4M). A true 3-AP maps to slots satisfying the AP equation modulo M: the combined rounding error is strictly less than 1/M. The selected slots forbid every nonconstant cyclic AP. Remove a point from each same-slot collision. Summing over pairs costs O(L²/M) in expectation because t(u−v) is uniform modulo one for u≠v. The expected initial size is L times the arc density, and Behrend's lower bound beats that collision cost (adjust the constant for small L). Now invert m≥c L exp(−C sqrt(log(2L))). This gives the stated bound, in addition to the exact small-budget rules. The approach places an upper ceiling on simultaneous liberation; it does not imply any lower bound on the cheap population.

Three archive lenses: [the named active wall rather than scalar trigonometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55991-L56003) motivates the outer strip; [the failed positive-measure overlap certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13901-L13912) distinguishes finding cheap sites from capping those already found; [the owner-filtration sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37271-L37283) keeps the paid set D common to all claims.

Next: seek actual low-budget sites distributed on many different owners, not several apparent releases from one deletion. Neither signed mean nor the fixed-length asymptotic follows.
