# Transfer 420 — rooted triangle-matching factorial fence and exact odd-cycle splice

Archive [S35c9 / S41](https://github.com/eliottcassidy2000/math/commit/bc7339090e0b262353b42e004ecd7f5477ea7db5) asks for a structural mixed-cycle forcing law and an all-order H=21 exclusion. We first distinguish the established gap from the new marked result.

## Known H=7,21 exclusion, small verification only

Busch, [A Note on the Number of Hamiltonian Paths in Strong Tournaments (2006), Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), proves exact strong minimum for s≥3:
- s≡0 mod3: 3·5^((s−3)/3);
- s≡1 mod3: 5^((s−1)/3);
- s≡2 mod3: 9·5^((s−5)/3).

Thus strong s≥7 forces H≥25; strong s≥5 forces H≥9. In an arbitrary tournament a Hamilton path visits strong components consecutively in their unique dominance order and H is the product of their counts. So H=7 would require a strong component H=7; H=21 requires a component H=7 or H=21. Independent subset endpoint DP over all 33,867 labelled tournaments of sizes 1–6 gives strong count sets:
```
1: 1
2: none
3: 3
4: 5
5: 9,11,13,15
6: 15,17,19,23,25,27,29,31,33,37,41,43,45
```
Neither 7 nor 21 is possible at any order. No need to repeat the 268-million-board n=8 check. This is a deduction from an established theorem and a small finite check; the excluded values were already known, including in the source behind [Chan–Pak's full conjecture](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17).

The archive's stronger-sounding conjecture that alpha_1=10 always forces a source or sink should not be inferred from that gap. Remove singleton SCCs and use the bounded strong core instead. By Moon's [vertex-pancyclic theorem](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/5D7CCBE66AB07BB3F90F771D1CD3CD08/S0008439500052875a.pdf/on-subtournaments-of-a-tournament.pdf), if disjoint cycles of odd lengths a,b have cross arcs in both directions, their union induces a strong tournament; it has a mixed directed cycle of length a+b−1, simultaneously covering all but one site. This works at all odd lengths, not just 3+3, and is an unconditional (known-theorem) answer to S41 Part N's proposed mixed-cycle extension. It does not alone count enough independent odd cycles to establish arbitrary missing-value assertions.

## New marked factorial fence

Fix root v and a matching of k rooted directed triangles v→a_i→b_i→v, with all 2k other vertices distinct. Put D on labels 1,...,k, with the directed forbidden relation i→j, i≠j, when b_i does NOT beat a_j (equivalently a_j→b_i forms another triangle through v). Write e=|D|. The count of actual triangles through v on this selected carrier is exactly k+e: the diagonal matches and the forbidden off-diagonal contacts.

For r≤k, let B_r count the particular alternating cycles
v→a_(i1)→b_(i1)→a_(i2)→b_(i2)→...→a_(ir)→b_(ir)→v
on distinct named pairs. Each sequence spells a different literal directed odd cycle. It is allowed precisely when no consecutive ordered pair lies in D. Thus:
```
B_1=k;
B_r = sum over linear directed forests J contained in D
      (-1)^|E(J)| binom(k-|V(J)|, r-|V(J)|) (r-|E(J)|)!.
```
The empty forest term is (k)_r; terms with too many vertices are zero. A linear directed forest here means a set of nonempty vertex-disjoint directed paths, so no directed cycles, indegree/outdegree at most one. This is exact inclusion–exclusion on the unwanted consecutive contacts: any selected forbidden arc set with a branching or cycle cannot appear; otherwise each ordered path contracts to one block, choose the remaining unused labels, and permute all blocks. No eigenvalues, unmarked overlaps, or independence assumptions enter.

In particular:
```
B_r >= max(0, (k)_r - e (r-1)! binom(k-2,r-2))     (r>=2)
B_k >= max(0,k! - e (k-1)!).
```
This is the first Bonferroni inequality and is exact for e=0 or 1. If the marked triangles are the only rooted triangles within the carrier (e=0), every ordered subset is legal. Therefore B_r=(k)_r (not just binomial(k,r)), and by the odd-cycle packing formula
H(T) >= 1+2 sum_(r=1)^k (k)_r = 2 floor(euler_number · k!)−1.
Here floor(euler_number·k!)=sum_(j=0)^k k!/j!, since the remaining positive tail is <1 for k≥1. This is a conditional factorial constraint on H in terms of the rooted triangle matching in a sparse root-triangle register, not a general strong tournament lower bound. For k=2,3,4 the resulting H floors are 9,31,129.

For any e, in the undirected graph with edges where either ordered forbidden contact exists, an independent set of size s≥ceil(k²/(k+2e)) exists. Indeed greedy random ordering selects a vertex if it precedes all its neighbors, giving expected size Σ1/(1+d_i)≥k²/(k+2e) by Cauchy–Schwarz. On those s pairs the forbidden relation is empty. Thus even when the first Bonferroni bound dies, H(T)≥2 floor(euler_number·s!)−1. The point is the named degree register, not just the total number of triangles.

## General odd-cycle rooted splice

For induced carriers A and B with exactly one common vertex v, a pair of odd directed cycles each through v can be spliced into one odd directed cycle supported on their union (length a+b−1). Remove v from both, then merge the two remaining directed paths while preserving each path's internal order. Such a merge exists: insert the vertices of the second path successively into the first, each insertion at or after the preceding inserted vertex, choosing the first later vertex beaten by the new vertex (append if none). Its initial vertex is one of the two initial endpoints (both beaten by v), and final vertex one of the two terminal endpoints (both beat v), so restoring v closes the cycle. Choose any deterministic merge. The resulting cycle determines each original cycle by restriction, making the splice injective for ordered pairs of rooted cycles. This adapts Busch's path merge to marked odd cycles.

Define U_A(z) as the odd-cycle packing polynomial of A without v, V_A(z) as z^−1 times the subseries of packs meeting v; similarly for B and union T. Then coefficientwise
U_T >= U_A U_B,
V_T >= V_A U_B + U_A V_B + V_A V_B.
The four contributions are disjoint by restriction of the root cycle to both carriers (with only v in a single unused side), and the other cycles stay in their respective side. When both root cycles are present they merge into one, hence V rather than zV in the last term. A root star of s carriers gives U_T≥∏U_i and V_T≥∏(U_i+V_i)−∏U_i. This is not the unrestricted multiplicativity of odd-cycle packing polynomials when rooted cycles compete. Unlike the factorial result, it works for arbitrary odd lengths and mixed root contacts.

## Exact replay
Subset DP uses dp[S,last]=∑ dp[S−last,prev] over arcs prev→last, base dp[{v},v]=1. For the factorial fence, a second independent test counts all ordered r-tuples of distinct labels and compares the alternating-cycle formula to inclusion–exclusion over every forbidden arc subset at k≤4. All 16,585 (k,r,D) cases passed (k≤4), directly comparing ordered-tuple counts against the subset zeta transform of the signed linear-forest contributions, including the empty forest. For k≤4, the full cross-matching relation on k(k−1) ordered contacts is enumerated, not sampled.

## Cross-links
[First support onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) prices literal disjointness; [star span vs Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) contrasts a marked star and the collapsed count; [path vs cycle Jacobsthal recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) illustrates why a path contraction differs from a cyclic closure. Peer [near-floor core stability](https://github.com/eliottcassidy2000/each-problem/commit/1269f7f774d879aa1f30065465b4c4e141400e01) studies an entirely different (ordered-component) frontier; the present rooted matching argument prices physical contacts *inside* a strong core. Can one force a large sparse rooted matching from a stipulated low Hamilton-count prime value? This is not full Chan–Pak coverage.
