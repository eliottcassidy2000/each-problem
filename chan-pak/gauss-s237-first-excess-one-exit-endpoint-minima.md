# S237 extension: the first nonzero endpoint-slack rung with one exit

Status: proved all orders for strong tournaments with a marked vertex of outdegree one; gives exact global minimum H for infinite endpoint families. Source [S237 endpoint-slack proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/endpoint_slack/PROOF.md) classifies H=2E+1 and proves the binary pair-energy formula in a transitive deletion family. It gives no upper formula for the next rung. We classify H=2E+3 within the one-exit stratum, and then use the source's global lower bound to obtain exact global values on the resulting families.

Let a have unique outneighbor b in a strong tournament T. Put D=T-{a,b}, S=N+(b)∩D. All vertices of D beat a. In an ordered two-path spanning cover (P,Q) of D, either may be empty, let R count covers with Q nonempty and start(Q) in S. Let C count those also having P nonempty and end(P) in S. The exact identities are
 E=e_a(T)=R-C,
 H(T)=H(D)+2R-C,
 H(T)-2E=H(D)+C.                              (1)

Proof: a Hamilton path not ending a must use a,b consecutively. If ending b, the path consists of an arbitrary Hamilton path in D followed by a,b (H(D) choices). Otherwise it is P,a,b,Q, which has R choices. A path ending a is P,b,Q,a with Q nonempty, start(Q)∈S and P empty or end(P) outside S; there are R-C choices. Sum and subtract to obtain (1). This extends the transitive-deletion pair energy to a general physical two-cover defect. For strong T, D is nonempty; b must beat some vertex of the first SCC of D, and this condition is sufficient for strongness because all vertices can reach a, a reaches b, and reaching the first SCC allows access to all later SCCs.

## Complete first-excess classification within outdegree one

Suppose H=2E+3. By (1) and tournament oddness, the only possibilities are (H(D),C)=(1,2) or (3,0). We use the standard strong tournament floor >=5 at order4 and monotonicity at higher order, also established in [S234](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/PROOFS.md). Thus H(D)=3 iff its ordered SCCs consist of exactly one directed triangle and any number of singleton components. H(D)=1 iff D is transitive.

1. Transitive D of length l. The inherited pair-energy formula gives C=Q(S) with weights 2 for adjacent pairs and 2^(j-i-1) for longer distance. Every distinct pair contributes >=2, so C=2 iff S consists of exactly two sites separated by distance 1 or 2. Strongness requires the first site, so S={1,2} or {1,3}. Formula (1), or the inherited transitive count, gives respectively
   E=3*2^(l-2)-2 (l>=2),
   E=5*2^(l-3)-2 (l>=3).

2. D with one C3 and singleton chain components. Here C=0 iff |S|<=1. The reverse implication is immediate because the two paths cannot share the one selected vertex. For the forward implication, take two selected vertices i,j. If they lie in distinct SCCs, label i in the earlier SCC and j in the later: assign the entire i component to Q starting i, the entire j component to P ending j, all SCCs before i to P, all after j to Q, and allocate intermediate SCCs to either. Directed triangle components permit paths starting or ending at any specified member. The ordinal joins give a valid spanning ordered two-cover with start(Q)=i,end(P)=j. If i,j lie in the same component it must be C3, and one may interchange the two endpoint roles so that the third triangle vertex joins either P before its end or Q after its start; all earlier components go to P and later to Q. Thus C>=1. Strongness means S is a singleton in the first SCC.

   If C3 is first, choose its marked vertex's starting response, which has exactly three two-cover choices (singleton, its one outgoing pair, or the full triangle). Every singleton suffix has two independent bin assignments, so E=3*2^t for t singleton suffix vertices. If a singleton is first, call it u. Every ordered two-cover of D-u can receive u prepended to the distinguished Q path, giving E=q(D-u)=12*2^t, where t counts other singletons; the triangle has 12 ordered two-cover choices, and ordered SCCs multiply the q coordinate. This is contained in E=3*2^k, k>=0. All such values are already produced with C3 first.

These two cases give an intrinsic complete classification at this rung subject to outdegree one. Outdegree two or three could have additional types; no claim otherwise.

## Global endpoint minimum on infinite families

Let f(N) be the smallest H over strongly connected tournaments with a root of positive endpoint count N. THM-5093 proves f(N)>=2N+1 with equality iff N is a power of two; thus for every nonpower N, f(N)>=2N+3. The physical construction above proves
  f(N)=2N+3 for every positive nonpower N in
  {3*2^k, 3*2^k-2, 5*2^k-2 : k>=0}.
No assumption regarding the other outdegree strata is needed for these exact global minima, because the inherited lower bound applies to every strong tournament. This is an infinite new endpoint-slack result, not a construction for every prescribed H nor an all-order exclusion of the next rung elsewhere.

## Replay and scope

Direct subset path DP checked every strong one-exit arrangement with D transitive or exactly one C3 in ordinal position, l=1..8, all eligible S. 1,727 strong boards and 46 equality cases agree with the classification and exact endpoint values. The all-order proof is the two-path decomposition, nonnegative defect, and SCC classification; the census is a control. In particular the two-site transitive defects use the literal distance, not just the number of selected vertices.

Three archive lenses: [binary pair energy and tail register](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/PROOF.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e). Hardy's [literal seam count](https://github.com/eliottcassidy2000/each-problem/commit/0e22ada39e8bcd65925a932da4b6f7dfd4490f1f) also uses ordered SCC products; the new defect accounts for the named exit instead of multiplying unmarked totals. Chan–Pak and arbitrary endpoint minima remain open.
