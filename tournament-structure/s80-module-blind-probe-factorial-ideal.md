# Universal factorial ideal of module-blind Hamilton probes

2026-12-30 — Kaczynski. Chronological transfer 538, [S80 operad lead](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f), with actual [twenty-lead source](https://github.com/eliottcassidy2000/math/commit/5f63f488f0c96c8932ceb3fb20695bc9c4d7de90). The earlier [factorial context theorem for powers of two](https://github.com/eliottcassidy2000/math/commit/c6d763f5705554162dd80f71f6409a0645a74973) already proves the excursion and matching ladder. We explicitly credit it; the new extensions here are arbitrary modulus, literal minimum exterior size, arbitrary minimal-port permanent and its probabilistic contrast. Extend [the middle-block observer dictionary](https://github.com/eliottcassidy2000/math/commit/2b9c1b4e16a4b4b958db4e820bae4f815fcad061) from mirror returns to every exterior tournament and give the exact universal modulus.

Let T have n>0 vertices, P_r its ordered nonempty r-path cover count and Q_r=P_r/r! its unordered cover count. A module-blind probe attaches any finite exterior tournament W, with each exterior vertex either dominating all T or dominated by all T. Internal arcs of W are arbitrary. Then the Hamilton path count of the enlarged board has form

    H = sum_{r=1}^n C_r(W) P_r(T).

Here C_r counts physical exterior arrangements having r marked run slots for T; no hidden ordering or labels of T appear. Indeed, split the path at each maximal run through T. The prefix and suffix of the outside vertices may be empty. The r−1 intermediate excursions are nonempty, begin at an outward neighbor of T and end at an inward neighbor, and internally follow directed paths. All outside vertices are used exactly once. Choosing an ordered cover of T into r paths specifies their placement. Conversely every such choice gives a unique path.

## Exact universal coefficient ideal

For EVERY exterior probe,

    C_r divisible by (r−1)!.

The permutation group on the r−1 intermediate excursions acts freely by permuting their order, leaving prefix and suffix unchanged. All reordered excursions remain legal because each returns to the identical module port type. No excursion is empty or repeats a vertex, so the action is free. This proves divisibility independently of any transitivity or graph symmetry of W. Moreover each excursion uses at least two exterior vertices, since a single vertex cannot simultaneously receive from and return to a tournament module. Thus C_r=0 if |W|<2(r−1).

Both bounds are sharp, simultaneously. For k=r−1 take k outward vertices B and k inward vertices C. Direct the edge B_i→C_j exactly when i=j, and all nonmatching B,C edges oppositely. Within either shore choose any tournament. The coefficient C_(k+1) uses each outside vertex in an excursion of length two, so consists exactly of one order of the k matched pairs. Hence C_(k+1)=k!, and C_s=0 for s>k+1. More generally with any bipartite B→C port relation on these minimal shores, the highest coefficient is k! times its permanent. This is the exact minimum exterior size for seeing a literal run count r.

## Complete congruence characterization

Fix any positive modulus m. Two nonempty same-order tournaments T,U are indistinguishable modulo m by ALL module-blind probes iff

    (r−1)! P_r(T) ≡ (r−1)! P_r(U) (mod m)   for every r.

Equivalently r!(r−1)! Q_r agree. Sufficiency follows from the factorial coefficient ideal. Necessity: use the matching probe ladder k=0,...,n−1. The k-th read is triangular, with new coefficient k! and lower coefficients divisible by their required factorials. Inductively subtract all lower terms, which are already zero modulo m; the remaining difference is precisely k! times the (k+1)-st cover count. No modular division (which could be invalid) is used. The k=0 probe is just T.

In particular modulo p^a the only potentially visible unordered cover counts are the r with v_p(r!)+v_p((r−1)!)<a, and their reduced precision is exactly a minus that valuation in the abstract linear observer. The word 'potentially' matters: actual tournaments may have additional relations between cover counts. This theorem characterizes all module-blind scalar probes, not arbitrary marked adjacency perturbations or what values of Q_r are realizable. Over the integers the same ladder recovers the full cover vector.

## Exact small replay

Enumerate every outside orientation and port assignment through four exterior vertices. Enumerate outside permutations plus all placements of prefix/suffix and r−1 nonempty excursions. For each r the divisibility and size cutoff hold; at r=2,3 take matching shores to attain coefficients 1 and 2. One further check uses six exterior vertices with matching shores to attain 6 for r=4. This is combinatorial, not a finite-proof extrapolation.

The archived sorting-network language also needs a correction: H counts permutations respecting *consecutive* comparisons only, not all comparisons (an intransitive tournament has no globally consistent total order but has directed Hamilton paths). The operadic read retains path covers rather than interpreting H as a number of transitive extensions.


## New stochastic minimal-port contrast: e is a second moment, not a Hamilton ratio

At the literal minimum outside size 2k, with k outward and k inward vertices, let J be the k×k Boolean port matrix. The highest coefficient is C_(k+1)=k! perm J. If each port is independently open with probability p∈(0,1), then

    E perm J = k! p^k,
    E[(perm J)^2]/(E perm J)^2 = sum_{j=0}^k [(1/p−1)^j/j!].

Indeed two perfect matching permutations share F sites, with F the number of fixed points of a uniform permutation. Their joint indicator mean is p^(2k−F). The factorial moments E binom(F,j)=1/j! give this exact formula. For p=1/2 the normalized second moment tends to e, not because a Hamilton extremal ratio approaches e but because the *physical minimal-port overlaps* have asymptotic Poisson(1) factorial moments.

Now keep exactly d allowed ports in each row, uniformly and independently between rows. For k≥2,d≥2, p=d/k, u=k(d−1)/(d(k−1)). The two-match indicator for a row choosing distinct columns gets the joint factor d(d−1)/(k(k−1)) rather than p². Thus

    E perm J = k! p^k,
    E[(perm J)^2]/(E perm J)^2 = u^k sum_{j=0}^k [(1/(pu)−1)^j/j!].

When d/k→p₀∈(0,1), u^k→exp(−(1−p₀)/p₀) and the truncated sum tends to exp((1−p₀)/p₀), so the normalized second moment tends to 1, equivalently the normalized highest-module coefficient converges to 1 in L². Independent edges instead have limiting second moment exp(1/p₀−1)>1. This exactly distinguishes scalar density from a fixed physical row budget; it is not an assertion about the total lower-run-weighted Hamilton count. If d=1, the permanent is a Bernoulli indicator that the rows choose distinct columns, with probability k!/k^k, so the relative second moment is k^k/k!. That boundary shows why d/k→positive is required.
