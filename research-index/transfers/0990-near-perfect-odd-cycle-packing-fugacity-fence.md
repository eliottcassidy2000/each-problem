# Archive pass 990 — a universal near-perfect packing fence at Hamilton fugacity

Source [Opus March 21 S95b](https://github.com/eliottcassidy2000/math/commit/9ad099f29c56e10a27f2b5b434d433c634795d3a), pinned raw727/index726. Read the source's deep_connections and Cartan-passage analysis. Its 'crystal phase' conclusion is based on maximum conflict degree sampled from triangle-only conflict graphs and setting an approximate critical fugacity to its reciprocal. This is not a thermodynamic phase theorem, and it does not imply concentration on maximum decompositions of the full odd-cycle packing model. Here is an all-order quantitative obstruction precisely at x=2, including regular strong tournaments.

## 1. Exact deletion-count inequality

Let α_l be the number of packs of l vertex-disjoint directed odd cycles in any n-tournament (cycle counts up to rotation). Write λ>0, Z=Σ α_l λ^l and P(K=l)=α_l λ^l/Z. Fix l with α_l>0, s=n-3l>=0, and 1<=j<=l. Set

    B(j,s)=binom(3j+s,s)(j+1)^s(s+2)^(3s).

Then

    α_(l-j) / α_l >= binom(l,j) / [B(j,s)(9/8)^j (j!)²].
    P(K=l-j)/P(K=l) >= (l)_j (8/(9λ))^j / [B(j,s)(j!)³].

The bound refers to the full odd-cycle packing polynomial, not a triangle-only truncation.

First, an m-tournament has at most m(m²-1)/24<=m³/24 cyclic triangles: transitive triangles are Σ_v binom(outdegree(v),2), and convexity gives this result. Let P_j be the maximum number of triangle partitions of all 3j vertices. Count each partition by a marked triangle to give
    j P_j <= (3j)^3/24 * P_(j-1) = (9/8)j³ P_(j-1).
From P_0=1, obtain P_j <= (9/8)^j (j!)².

Now consider all ways to delete j cycles from a given l-pack. There are binom(l,j) such choices. Every resulting (l-j)-pack has at most 3j+s available vertices, since the retained cycles use at least 3(l-j). Bound the number of disjoint j-cycle completions on those sites. Each directed odd cycle contains a directed triangle in its induced vertex set (a tournament with no triangle is transitive). Choose a deterministic canonical such triangle for each cycle. These j disjoint triangles use exactly 3j vertices. Choose their core vertex set in at most binom(3j+s,s) ways, and partition it into directed triangles in at most P_j ways. Assign each leftover site (at most s) either to one of these named triangles' cycles or to the unused set, at most (j+1)^s choices. If t extra vertices belong to one triangle, at most (t+2)! cyclic orders are possible; when t=0 the directed triangle is unique. For t>=1, (t+2)! <=(s+2)^(3t), giving at most (s+2)^(3s) cycle choices in total. These data retain the original pack, though not all choices are valid or canonical. Thus the completion bound is B(j,s)P_j. Double-count the marked deletions to prove both inequalities. At s=0 the side factor B is exactly one.

## 2. Top-layer mass is exponentially small on the natural cubic-root scale

If n=3k and α_k>0, all maximum packs consist of a directed triangle partition. For any fixed λ>0 put a=(8k/(9λ))^(1/3) and choose j=floor(a). For large k,
    log((k)_j (8/(9λ))^j/(j!)³)
      =3a - (3/2)log a + O(1).
Indeed (k)_j/k^j=exp(O(j²/k))=1+o(1), Stirling for j!, and rounding a down contributes O(1) to this logarithm. Since total probability is at least the single deletion-layer probability, we have the uniform bound

    P(K=k) <= O_λ(a^(3/2) exp(-3a)).

At λ=2, 3a=(4n)^(1/3). This does not claim that the exponential rate is optimal; it is a universal upper bound on the top term. The direct j=1 counting is sharper at high fugacity: each (k-1)-triangle pack has at most one triangle extension when n=3k, hence α_(k-1)>=k α_k. Therefore P(K=k)<=λ/(λ+k) for every λ>0. In particular λ/n must diverge for top-occupancy probability to approach 1 on any triangle-partition family. This necessity is not a universal sufficiency statement. For an ordinal join of k directed triples the exact top probability is (λ/(1+λ))^k, and λ/k->infinity does suffice on that specific family.

Strong regular witnesses are abundant: take a cyclic order-three tournament and substitute a regular f-tournament in each site, f odd. This is strong and regular of order n=3f, and matching one vertex from each shore gives f disjoint triangles. Hence its maximum layer really is k=f. The bound applies along this unbounded zero-commutator family. Sector decoupling cannot by itself make the full maximum decomposition dominate the Gibbs mass.

## 3. A growing forbidden band for near-perfect occupancy at λ=2

The same deletion bound covers *all* tournaments, without assuming a triangle partition. Use natural logarithm and assume n sufficiently large. Put

    s0 = n^(1/3)/(50 log n).

For every layer l with 0<=s=n-3l<=s0 and α_l>0, choose a=(4l/9)^(1/3), j=floor(a). Since 3j+s<=n, j+1<=n and s+2<=n, we have B(j,s)<=n^(5s). The logarithm of the probability ratio in section 1 is therefore at least

    3a - (3/2)log a - O(1) - 5s log n.

Uniformly for these layers l=(n-o(n))/3, so 3a=(4n)^(1/3)(1+o(1)), and 5s log n<=n^(1/3)/10. For all sufficiently large n the ratio is at least exp(n^(1/3)). Consequently every such layer has mass at most exp(-n^(1/3)). Sum over at most n+1 layers, using zero mass if none exists. We obtain the explicit universal bound

    P(n-3K <= n^(1/3)/(50 log n)) <= exp(-n^(1/3)/2)
    for all sufficiently large n, at λ=2.

In particular E[n-3K] >= (1-o(1)) n^(1/3)/(50 log n). Here n-3K is *deficit relative to the theoretical maximum number of cycles*; it includes both unused sites and sites beyond three per odd cycle. We do not identify it with uncovered vertices. For each fixed deficit s the preceding proof yields the larger exponent approaching (4n)^(1/3) up to polynomial factors, retaining exact length labels. The result rules out dominance by maximum or near-perfect decomposition in this strong sense. It does not rule out extensive cycle counts, nor establish a limiting thermodynamic phase of the heterogeneous conflict graphs.

## 4. Independent replay and other archive corrections

{"counts":224,"checks":1140,"fixtures":[{"n":6,"coeff":["1","14","4"]},{"n":9,"coeff":["1","885","273","37"]},{"n":12,"coeff":["1","90330","66218","7640","584"]}]}
The exact checks use 224 tournaments at n=6,9,12 (seeded orientations plus cyclic three-shore founders). Compute every directed odd-cycle support multiplicity via subset DP anchored at its least vertex. For the packing polynomial on a vertex mask S, choose least v, then either leave v unused or choose an odd cycle support U containing v and multiply by its cycle multiplicity and the packing polynomial on S-U. All 1,140 marked deletion inequalities agree after clearing denominators. The three displayed founder coefficients are exact; the n9 founder is regular and strong, its top weight 296 out of 3159 at λ=2, far from dominating. The analytic proof, not these sizes, establishes the all-order bound.

The source's other prime-lattice question was already resolved on the last [S94 transfer](https://github.com/eliottcassidy2000/each-problem/commit/8e2d0fb78f6cd6fc193108bf41d2d669a2b116ad): 7/15 and 11/15 have twice-rapidities log(11/4) and log(13/2), requiring prime logs11,13 but no irrational coefficient; prime5 cancels. n7 likewise requires further primes but not7. The real Cartan sector split does not identify those primes. No new priority claim.

The supposed torsion explanation of H=7 or21 is not a proof: the formal group in characteristic zero is isomorphic to the multiplicative group under (1+x)/(1-x), its torsion does not specify a tournament map or packing obstruction. H=42 is excluded by Rédei parity, contrary to language in the archived script. The adjacent Betti 'budget' also does not follow from the formal group and must respect the counterexamples in the distinct-vertex convention; regular-path and distinct-vertex calculations are different.

## Three archive lenses and peer link
* [Original Cartan passage](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/07-reflections/the-cartan-passage.md) proposes maximal cycle occupancy; the deletion fence is the correct marked statistical-mechanics test.
* [Chan–Pak disjoint triangle cost](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/chan-pak-disjoint-triangle-cost.md) maps whole odd cycles to contained triangles but keeps the extra-cycle penalty separate; this proof tracks every possible extension.
* [Regular five packing defect](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/tournament-five-chan-pak-packing-defect.md) uses named deletion cores and distinguishes same H with different packing thresholds. Here the marked deletion multiplicity is the control, not H alone.
* [Hardy's packing matroid criterion](https://github.com/eliottcassidy2000/each-problem/commit/a090a7c39c156499f08d69c999d806f921e2b0d1) is a separate exact condition on the conflict graph. The present proof needs no exchange axiom, and applies to any tournament. A useful next problem is the optimal cubic-root rate in regular founders or growth of the typical deficit.
* Supporting searches across abstract-structures, numerology, translations, each-problem did not yield a direct maximum-fugacity hit on the queries used.

No Paley Hamilton-extremality or unrestricted Chan–Pak claim. No asymptotic model-calibration claim.
