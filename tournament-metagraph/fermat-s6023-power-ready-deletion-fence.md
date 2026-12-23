# Power-scale deletion complexity for ready Chan–Pak targets (S6023)

Source: [ready-core growth and mod18](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ready_core_growth_and_mod18_20261117/README.md). The archive proves exact finite dyadic-ray reduction at fixed deletion g and bounds the ray count by counting every tournament on O(log g) vertices. That gives a subexponential deletion-complexity fence. We replace the labeled-board census by the **integer ray numerator itself**, using the two-slot packing read.

## Theorem

Let N(X,G) count distinct ready Hamilton values H≤X that admit a normalized root with deletion count g≤G, in the archive's exact sense O−E=g, d=H−2E+g=0. For X,G≥2,
[
N(X,G) = O(G^{3+3\log_3 2}\log(2X+G)).
]
More explicitly one may take 16 times the sum of g^(2+3 log_3 2) over odd g≤G, multiplied by 1+floor(log₂(X+G)). The analogous bound holds for d in a fixed finite set with K=g−d/2>0 (constant depends on the set).

For every fixed β<1/(3+3 log_3 2)=0.204382397588..., the fraction of primes p≤X admitting a ready re-encoding of H=p with g≤p^β tends to zero, as does the fraction of primes p with H=7p admitting g≤(7p)^β. Thus almost every prime target that can be rearmed in this architecture demands power-scale deletion complexity, not just the old exp(sqrt(log X)) bound. This is a necessary condition for the stated readiness architecture, not an existence theorem.

## Proof

Use the archive's exact reduction, not its terminal numerical bound. Decompose the deletion tournament D into ordered strong components. The nonsingleton components contain at most 3 log_3 g vertices altogether by the multiplicative Hamilton path count and the cited strong-component floor. Among singleton components, trim the initial global sources, retain only the active interval from first to last outcontact, and retain at most one terminal singleton needed to keep a nonempty suffix. The archive's positive K=g counts even-vertex paths with both endpoints in the outcontact set. If s singleton vertices lie strictly between the extreme components, at least 2^(s−1) choices of even subset yield distinct weighted paths, hence s≤1+floor(log₂ g); the endpoint singleton components add at most two and the suffix adds at most one. The reduced deletion tournament therefore has
[
n_D ≤ 3\log_3 g+\lfloor\log_2 g\rfloor+4.
]
Deleting the redundant terminal singletons keeps g,d and divides 2E by powers of two. So we need only bound the possible odd numerator A of the ray H=A·2^t−g.

Every root-starting nonempty deletion path, weighted by the Hamilton count on its complement, is counted by an ordered two-slot cover of D (first slot nonempty). The root singleton contributes exactly g. Since O−E=g, we have 2E=E+O−g≤P_D(2). In the packing expansion, any pack having c odd nontrivial cycles and u uncovered vertices contributes 2^c to P_D(1)=g and 2^c·2^(c+u) to P_D(2). The number of atoms c+u cannot exceed n_D. All terms are nonnegative, so P_D(2)≤2^n_D g. Therefore the odd part of 2E satisfies
[
1≤A≤16g^{2+3\log_3 2}.
]
This is a bound on a named numerical invariant rather than a count of possible tournament graphs. For each pair g,A there are at most 1+floor(log₂(X+G)) nonnegative exponents t with H≤X. Summing over odd g≤G proves the claimed polynomial bound. If d belongs to a fixed finite set, use K=g−d/2 and 2^floor(log₂ K)≤O(g), changing only the constant. 

For β below the stated threshold, the exponent of X in N(7X,(7X)^β) is strictly less than one. Dividing by the prime count π(X)~X/log X gives o(1). The same argument applies to H=p. Even at the threshold β=1/κ, κ=3+3 log_3 2, the bound gives zero relative prime density if G=X^(1/κ)/(log X)^(2/κ+ε) for any ε>0. No distributional conjecture on primes enters.

## Relation to archived tools

The one-port 15/17 controller with 2E=18, the exact deletion-five ray A=19 with 1211/1213 unit witness, and the bivariate packing flatness source's P(2) slot observer are three distinct archival mechanisms. The first has a permanent factor-three obstruction to ready 7p, the second has actual phase 5 mod18, and the third supplies the sharper bound on the whole odd ray numerator. The peer [Opus S79 logarithmic reversal tariff](https://github.com/eliottcassidy2000/each-problem/commit/3d588c100035881b744a5c6a183fbffd4f424198) similarly counts the invariant's physical resource instead of coarse graph labels. It is not legitimate to identify reversal count and deletion count; the common technique is replacing an ambient graph census by a constrained named resource.

The exact power exponent need not be optimal. Its improvement comes from a universal packing inequality; a stronger extremal P(2)/H law within compressed ready cores could further increase the exponent. For example, the argument includes many odd numerators that are not actually realizable, and says nothing about arbitrary nonready cores.
