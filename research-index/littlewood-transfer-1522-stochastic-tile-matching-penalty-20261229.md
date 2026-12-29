# Transfer 1522 — exact stochastic staircase product bound with matching overlap penalties

Source [Oracle May10 S3 staircase reliability audit](https://github.com/eliottcassidy2000/math/commit/a29f06c0e7f50e8f5df4cf6e27dc8cfa4aea5a8f). Its expectation model samples independent backward-route inclusion, with an absent route restored to its forward orientation. That model is not edge-deletion network connectivity, and the archive's blanket claim that all near-transitive conflict graphs are cluster graphs is false.

Fix candidate reversed arcs E with windows [b,a), ranges r≥1. Independently include e with probability p_e, otherwise orient forward. Write w_e=2^(r_e−1), and let T_S be the tournament for realized subset S. The [universal strip-code bound](https://github.com/eliottcassidy2000/each-problem/commit/1a2a54b0c88a23d47a2ad3212a7b124809138775) gives
**E H(T_S) ≤ ∏_{e∈E}(1+p_e w_e).**
For positive-probability arcs of range≥2 equality holds precisely when those windows have pairwise disjoint interiors (touching allowed). If any positive-probability arc has range1, strictness holds. Indeed pointwise H≤product with exact equality criterion, and independence factors the expectation of the product. Every pair of positive-probability overlapping arcs occurs together with positive probability. For disjoint/touching windows the equality is exact, including endpoint chains.

## Strong quantitative penalty from pair conflicts

For range≥2 define the deterministic pair loss
δ(e,f)=(1+w_e)(1+w_f)−H(T_{\{e,f\}}),
which is explicitly computable by [closed overlap formulas](https://github.com/eliottcassidy2000/each-problem/commit/c673f7200dcc8f47cd349deb9b2f740f701a4755). It is positive exactly when the windows overlap in their interiors.

For each S and subset A⊆S define N_S(A)=# Hamilton paths in T_S using exactly the backward arcs A. The strip code gives
d_S(A)=∏_{e∈A}w_e−N_S(A)≥0,
and total gap product−H equals Σ_{A⊆S}d_S(A). If e,f∈S, for A⊆{e,f}, N_S(A)≤N_{\{e,f\}}(A) because the larger tournament's valid forward arcs remain valid upon removing other reversals. Hence Σ_{A⊆{e,f}}d_S(A)≥δ(e,f). For each matched pair of range≥2 arcs, d_{\{e,f\}}(∅)=0. Thus summing only nonempty A⊆{e,f} already gives at least δ, even if range-one arcs are present elsewhere in S.

Now take ANY matching M in the overlap graph on tile labels, i.e. disjoint pairs of candidate arcs. For a realized S, retain only the pairs contained in S. The nonempty descent subsets A⊆{e,f} belonging to different such pairs are disjoint as subset-index sets. Their deficits can therefore be added WITHOUT double counting:
product−H(T_S) ≥ Σ_{ {e,f}∈M, e,f∈S} δ(e,f).
Taking expectation proves the sharper bound
**E H ≤ ∏(1+p_e w_e) − Σ_{ {e,f}∈M} p_e p_f δ(e,f).**
Choose a maximum-weight matching with weights p_e p_f δ(e,f) for the strongest bound of this form. It is polynomial in the number of candidate tiles plus the bit cost of the explicit powers. The penalty is exact at two tiles. It is a lower bound on product loss for multiple overlaps, not an assertion that all higher-order correlations vanish.

## Exact two-route response and a reliability caveat

For just two routes e,f,
E H=1+p_e w_e+p_f w_f+p_e p_f(w_e w_f−δ(e,f)).
This follows by four-case expectation (or by the matching bound being exact). For a realized tournament there is always at least one Hamilton path by Rédei, so probability of existence in this *orientation replacement* model is 1, irrespective of p. Expected H measures multiplicity, not probability of network survival under actual deletions.

Nor is H monotonically increasing when more backward routes become active: on five sites E={[0,3],[0,4]} gives H=11, but adding [0,2] gives H=9, verified by literal path counting. Thus an unqualified positive marginal reliability statement about reversals is false.

The archive also calls every near-transitive conflict graph a cluster graph. Already three touching range-two windows [0,2],[2,4],[4,6] have three single-window directed triangles inducing a P3 in their conflict graph (first touches second, second touches third, first and third disjoint), so it cannot be a disjoint union of cliques. For disjoint-interior chains it is instead an interval graph: odd cycles correspond to runs of windows, and two run-cycles intersect exactly when their closed endpoint intervals meet (shared chain endpoints are always included). Distinct cycle choices with the same run yield identical closed intervals, hence a clique of duplicates. This explains the exact chain run-polynomial without the erroneous blanket cluster property.

Three archive lenses: [S3 stochastic staircase audit](https://github.com/eliottcassidy2000/math/commit/a29f06c0e7f50e8f5df4cf6e27dc8cfa4aea5a8f), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). Peer [two-path suffix exchanges](https://github.com/eliottcassidy2000/each-problem/commit/27b303a3924e4f531c0990743a7edce2313f2e54) likewise preserve actual path components rather than just aggregate mass, and the disjoint comparison price in the channel was a useful analogous matching guard (not imported as a proof). No probability claim about true failure networks, no arbitrary near-transitive polynomial count, no general Chan–Pak.

Independent review PASS, including independent literal nonmonotonicity witness, exact stochastic equality, interval conflict structure, and sharpened matching argument even with range-one arcs elsewhere.
