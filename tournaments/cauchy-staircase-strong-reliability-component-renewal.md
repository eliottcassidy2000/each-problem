# Actual strong-connectivity reliability of a random staircase tournament

Transfer 1493, [Oracle May 10 S3](https://github.com/eliottcassidy2000/math/commit/a29f06c0e7f50e8f5df4cf6e27dc8cfa4aea5a8f). The archive's Monte Carlo models an unavailable express route by restoring the forward arc, not by deleting both possible directions. Its H is Hamilton-path diversity, not all-terminal connectivity probability. The interval-clique claim also has counterexamples already visible in that source's output (strict nesting at ranges 2,5 has disjoint cycle supports). Here is an all-order exact reliability compiler that avoids that issue entirely.

Take ordered sites 1,...,n; consecutive arcs point forward. For every nonconsecutive pair a<b independently reverse its forward arc with probability p_ab (possibly 0 or 1). Let q_ab=1−p_ab, and set q_(a,a+1)=1. Equally, the forward backbone may be the only obligatory forward route and any activated backward route may leave its forward arc intact: the following SCC result still holds provided no other backward arcs are present.

**Literal cut theorem.** Define C_j as the event of NO active backward arc from a vertex >j to a vertex ≤j. Strong components are contiguous intervals, with boundaries exactly the C_j that occur. Indeed every vertex between endpoints of an active backward arc joins its endpoints in a strongly connected subgraph via the forward backbone; overlapping closed intervals (including touching at one site) merge. If every cut within a block is crossed by at least one backward interval, these intervals form one connected chain by overlap, merging the entire block. Conversely no path returns across an uncovered cut. Singleton intervals fill all uncovered vertices. This argument uses the physical backbone and not the odd-cycle conflict graph.

For an interval [a,b], let R(a,b) be probability its induced network is strong. Let
   Q(a,j,b)=∏_{a≤u≤j<v≤b} q_uv.
The first SCC ending at j has probability R(a,j)Q(a,j,b) for j<b, since internal strong connectivity and the absence of crossing back arcs involve disjoint edge sets. Therefore
   R(a,a)=1,
   R(a,b)=1−Σ_{j=a}^{b−1} R(a,j)Q(a,j,b).
If F(a,b;z) is the pgf of the number of SCCs, take F(b+1,b;z)=1 and Q(a,b,b)=1:
   F(a,b;z)=Σ_{j=a}^{b} z R(a,j)Q(a,j,b)F(j+1,b;z).
Thus the entire distribution, not just probability of one component, is polynomial-time in n in arithmetic operations for arbitrary heterogeneous independent reliabilities. Directly computing all products from scratch is polynomial (and exact rational arithmetic for rational input); prefix products or separate zero-counts accelerate it. Bit lengths and input cost are not claimed constant.

For a prescribed composition into consecutive intervals V₁,...,Vₖ the exact probability is
  ∏_i R(min V_i,max V_i) × ∏_{u,v in different blocks,u<v} q_uv.
Consequently the cut failures are not generally independent; the joint event at any set of boundaries simply forbids all pairs crossing at least one of them. For cuts j<k, the shared reversed-arc bank consists of u≤j, v>k, so for positive q,
   P(C_j∩C_k)/(P(C_j)P(C_k))=(∏_{u≤j,v>k}q_uv)^(-1).
This quantifies precisely the overlap that a product of marginal reliabilities misses; at zero q the direct event product remains valid.

## Uniform reversal probability: first three asymptotic shells

Suppose all nonconsecutive reversal probabilities equal p=1−q with fixed 0<q<1. The cut j has probability q^(j(n−j)−1) (subtract the one compulsory adjacent edge). Thus R_n obeys R₁=1 and
   R_n=1−Σ_{r=1}^{n−1}R_r q^(r(n−r)−1).
Equivalently for a composition n=r₁+...+rₖ, its probability is ∏R_{r_i} times q^((n²−Σr_i²)/2−(k−1)), subtracting exactly k−1 forward adjacent arcs. Notice R₂=0 and R₃=p; there is never a size-two SCC.

**Sharper failure asymptotic.** As n→∞ with fixed q,
   1−R_n = 2q^(n−2) − q^(2n−5) + 2p q^(3n−10) + O_q(q^(4n−17)).
Proof: C₂ implies C₁, because every allowed reverse edge crossing cut 1 also crosses cut 2; reflected C_(n−2) implies C_(n−1). The union of the two end failures has exact probability 2q^(n−2)−q^(2n−5), their shared forbidden edge (1,n) counted once. To add C₃ without either end failure, condition on its cross arcs absent. Then the edge 3→1 must be active (probability p); the right end has n−5 remaining reverse edges (at least one must be active), independent of that edge for large n. Hence P(C₃ excluding both ends)=p q^(3n−10)(1−q^(n−5)); reflect at n−3. Their intersection is bounded by q^(6n−29), because the two forbidden banks share 3×3 cross pairs. All remaining cuts are j=4,...,n−4. For 4≤j≤n/2, the loss j(n−j)−1≥4n−17+(j−4)(n/2−4), so a geometric series bounds their union by O_q(q^(4n−17)). The discarded residuals from C₃ and the intersection are also of that order or smaller. This is a precise first-crossing versus later-boundary expansion. It is not an expansion for H.

## Replay and scope

All 33,868 labeled allowed boards for 1≤n≤7 were enumerated: compute transitive closure of the actual directed adjacency, compare the SCC count to uncovered-cut count, then compare every histogram bin to the renewal recurrence at p=1/2 (dyadic exact arithmetic). Counts in order k=1,...,n:
n1: [1]; n2: [0,1]; n3: [1,0,1]; n4: [5,2,0,1]; n5: [50,10,3,0,1]; n6: [903,101,15,4,0,1]; n7: [30773,1816,153,20,5,0,1].
The recurrence is exactly justified by independent edge sets, not fitted to these finite rows.

The Hamilton path count can remain high even if strong connectivity fails: disjoint non-touching cyclic blocks can multiply their H while the separating cut is still uncovered. Both models have certain forward-backbone reachability 1→n, so neither the H mean nor that one-direction existence event reads all-terminal reliability.

Three archive lenses: [blocked first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) gives the first genuine stopping cut; [named shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) explains why touching intervals merge; [the precise gap race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) keeps the order of stops. The peer's [transitive-fiber chain contraction](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) likewise preserves literal surviving blocks; our component renewal is a probability statement, not homology preservation.
