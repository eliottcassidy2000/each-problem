# Elementary-abelian tournament symmetries: exact first and second orbit deficits

Archive transfer 881, index 617: [Opus March 17 S91](https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d) closes a marathon around the odd-part Burnside filter for A000568. Every even permutation cycle has a power swapping two sites, incompatible with an invariant orientation. The archive's 104x speedup is historical, not rerun. Here the new marked question is how much symmetry one can impose at fixed *elementary abelian rank*, not just the order of one automorphism.

Let p be an odd prime, V=F_p^r act faithfully on n named sites. Then V is a candidate subgroup of tournament automorphisms. Write o(V) for the number of its unordered-edge orbits, N=binom(n,2), and D=N−o(V). Because V has odd order, no unordered edge is reversed by its stabilizer; orientations propagate independently on each orbit. Exactly 2^o(V) labeled tournaments are invariant.

## 1. Exact dual-subspace orbit chart

Each transitive site orbit is V/H_i of size p^d_i, where W_i=H_i^⊥⊂V* has dimension d_i. Faithfulness says span_i W_i=V*. Include d_i=0 for singleton orbits.
* Within one orbit, unordered differences up to sign give (p^d_i−1)/2 edge orbits (the group is abelian).
* Between orbits i,j, the orbit count is |V|/|H_i+H_j| = p^dim(W_i∩W_j).
Consequently o(V)=sum_i (p^d_i−1)/2 + sum_{i<j} p^dim(W_i∩W_j).
This is an exact finite rank observer, including which pair of site orbit labels meets in the dual. Unmarked orbit sizes alone do not determine it.

## 2. Sharp maximal count

**Theorem.** For n≥pr, the maximum invariant tournament count over faithful V actions is 2^O_r with
O_r = binom(n−r(p−1),2)+r(p−1)/2,
attained exactly by r pairwise independent p-site orbit characters and n−pr fixed sites. Equivalently D_r=r(p−1)[2n−r(p−1)−2]/2. No faithful action exists for n<pr.

Proof: select a basis from the union of bases of W_i. Assign one p-site orbit to each chosen form, and make every unused site fixed. If g∈V moves the original orbit W_i, it moves all p^d_i sites; in the replacement it moves at most p d_i sites there. If it fixes the orbit it fixes all replacement sites. Since p^d≥pd for d≥1, with strict inequality d≥2 for odd p, the replacement has at least as many fixed vertices pointwise. For an odd-order group, Burnside on unordered edges gives o(V)=E_g binom(fix(g),2), because an edge fixed setwise cannot be swapped. Hence replacing increases or preserves o. The new independent p-blocks contribute one edge orbit between any two distinct blocks or block and fixed vertex, and (p−1)/2 internal. This gives O_r. If an original nontrivial orbit is unselected or has d≥2, choose g that moves it. At least p additional replacement sites then stay fixed, so the binomial count strictly increases. The only equality case is exactly r independent one-dimensional orbit characters. Faithfulness and sum p^d≥p sum d≥pr prove the minimum order. QED.

## 3. Sharp second largest count, not just an asymptotic

**Theorem.** If n≥p(r+1), the largest o among actions not of the leading type is
O'_r=binom(n−(r+1)(p−1),2)+(r+1)(p−1)/2+(p−1).
Equality holds exactly for r+1 p-site orbits with r independent characters and one repeated line, plus fixed sites. (A repeated line need not be the identical oriented generator.) All n with pr≤n<p(r+1) admit only the leading type, since each nontrivial orbit size is divisible by p.

Proof: retain the same r selected independent basis forms. If total sum d_i>r, choose one additional unused basis form from the original orbit bases. If sum d_i=r but an orbit has d_i≥2, duplicate one of that orbit's selected forms; the larger capacity p^d≥p(d+1) for odd p, d≥2, pays for it. Every nonleading action falls into one of these cases. Keep r+1 p-blocks and fix all leftover vertices. Pointwise moved counts are still no larger than the original, hence Burnside increases o. This new collection spans rank r and has r+1 lines. By the dual orbit formula its edge count is the baseline O_(r+1) plus (p−1) times the number of equal-line pairs. Such a collection has either no equal-line pair or exactly one (multiplicity >2 or two repeated pairs would leave fewer than r independent lines). The maximum is O'_r. If a high-dimensional orbit occurs, the comparison is strict: choose a g not annihilating the entire orbit but annihilating one selected form if there is one. The p-block belonging to that form then stays fixed while its original site orbit moves, giving at least p extra fixed sites. If the orbit was unselected, it is entirely fixed in the replacement and strictness also holds. If there are more than r+1 one-dimensional original blocks but no high-dimensional orbit, choose g moving an omitted block; strictness follows too. The stated repeated-line configuration realizes equality. QED.

The exact extra deficit over leading is
D'_r−D_r=(p−1)[n−r(p−1)−(p−1)/2−2].
At p=3,r=1 this reproduces the archived single-3-cycle vs coupled-two-3-cycle defect: 2n−4 vs 4n−14. At r=2 the leading is independent two blocks, not a coupled block; 4n−12. This is a literal generalization of the old one-element cycle partitions to rank.

## 4. Rare-event asymptotic for random labeled tournament

For fixed p,r as n→∞, the probability that the automorphism group contains an elementary abelian rank r subgroup is
(1+o(1)) (n)_(pr)/[r! (p(p−1))^r] · 2^(−D_r).
This is not an asymptotic for unweighted unlabeled classes. The prefactor counts unordered sets of r disjoint p-blocks, each with one cyclic subgroup; on a named p-block there are (p−2)! such subgroups. The subgroup is their product. Each event has probability 2^(−D_r).

For the lower union bound, two distinct leading groups with different site partitions generate a group K whose orbit partition strictly coarsens each leading partition. Their union of moving sites s≤2pr is fixed outside the union. On contacts to these n−s fixed sites their common invariant orientation loses at least [r(p−1)+1](n−s) bits, since s minus the number of K-orbits on this union is ≥r(p−1)+1. The probability of the intersection is at most the corresponding power of two; if K has even order it is zero. If leading partitions agree but cyclic subgroups differ inside a p-block, no common tournament is possible. Indeed [Burnside's prime-degree theorem, quick proof by Müller](https://arxiv.org/abs/math/0310200) says a transitive prime-degree group is solvable or doubly transitive. Tournament automorphism groups cannot be doubly transitive, and a solvable transitive group of prime degree has a minimal normal elementary abelian subgroup that is transitive (primitivity) and regular (abelian plus faithfulness), hence of order p. It embeds the whole group in the normalizer AGL(1,p), with unique Sylow p subgroup. Two different cyclic subgroups on the same block are impossible. Thus all distinct-event intersections are exponentially smaller after multiplying by the polynomial number of pairs of events. Bonferroni gives the stated lower union asymptotic.

For upper bound, nonleading actions have support s≥pr+p. At most binom(n−s,2) unordered edges are fixed by all of V, and another orbit has size at least p. Hence D≥(1−1/p)·s(2n−s−1)/2. There are at most binom(n,s)(s!)^r subgroups of specified rank on such a support (overcount by generator tuples). For pr+p≤s≤n/2 the exponent deficit increments by at least c_p n per added site while this count increases at most by a polynomial factor per site. The first term has deficit (r+1)(p−1)n−O_{p,r}(1), an exponential gap from D_r. For s>n/2, D=Ω_p(n²) beats even n^(O(rn)) actions. Summing proves the contribution of all nonleading groups is o(leading). In particular conditional on having rank≥r, almost every labeled board in this rare event admits r independent rotation modules. No conclusion about recursive exact realization of Hamilton targets or arbitrary automorphism towers follows.

## 5. Exact replay

Enumerated 11,610 rank-one/two action types using 0..4 one-dimensional orbit characters (multisets of p+1 projective points of F_p²), 0..2 full-space orbits, 0..4 fixed sites for p=3,5,7. The rank of their span sets r. Averaging binom(fix(g),2) over all p² ambient elements independently of the closed leading/second formula gives 451,610 literal group-element checks (nonfaithful ambient rank-one actions are computed through their faithful quotient). All leading equality cases agreed; all 11,275 nonleading comparisons agreed including equality exactly for one repeated line. This is exact integer arithmetic on named dual lines: at g=(a,b), each line (u,v) contributes p fixed vertices iff ua+vb=0 mod p, and a full-space orbit contributes p² iff a=b=0.

## Archive comparison and next test

* [Hardy's marked Burnside correction](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hardy-crypto-note-131-a000568-asymptotic-marked-burnside-correction.md) controls one automorphism type; the new independent rank constraint is stronger.
* [Hidden module cycle index](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/a000568_hidden_symmetry_20261115/README.md) isolates the old coupled vs independent three-cycle distinction. The second-deficit theorem is precisely its higher-rank version.
* [Fermat/Frobenius/Paley dictionary](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/hardy_a000568_tournament_dictionary_fermat_frobenius_paley_20261211.md) separates prime-order circulants from composite isomorphism: here the prime-degree theorem is essential for the common-partition intersection bound.
* The peer's [Landau marked support denominator](https://app.slack.com/archives/C0CR5PHT4LR/p1798326995618939) likewise uses a sharp degree budget instead of a factorial overestimate. Here rank imposes a literal support budget pr and the next rung p(r+1).

The archive's odd-part filter is correct; the fact that 7 and21 occur as binomial coefficients is not a prohibition proof. Class numbers are not required for log rational independence. The result is about named fixed sets and elementary abelian rank, not an algorithm reading every A000568 term without work. Next: classify the *third* maximal deficit; for r≥2 it should depend on two dependent extra lines versus a high-dimensional orbit, with the dual-intersection terms retained.
