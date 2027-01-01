# Rooted gap-composition census on the Ostrowski ladder, and a converse obstruction

Named archival transfer 692; logical index 2974, mac-mini:2026-07-04:S38. Source [actual S38](https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97), [HYP-4076](https://github.com/eliottcassidy2000/math/blob/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97/05-knowledge/hypotheses/HYP-4076-covering-min-ostrowski-ladder-three-gap-fibonacci.md), and its reflection read. The continued fraction [0;n-1,k]=k/((n-1)k+1) is correct. It does not by itself give rigidity. In particular the reverse use of the three-gap theorem needs a genuinely new hypothesis. The claimed wrap split at the deep well is into 1 and n: the old wrap length is n+1, not 2n+1, because the origin is marked.

## Rooted all-rung census

Let n>=3, k>=1, q=(n-1)k+1. A phase card consists of n distinct points of Z/qZ including 0. Restrict to cards with both gaps incident to 0 equal to k and every gap at most k. This is a precise metric/phase class, not the signed pairwise separation problem. The ordinary clearance from the origin is exactly k/q. The ordered internal gaps are k-d_1,...,k-d_(n-2), with nonnegative integers d_i summing to k-1. Conversely every such sequence reconstructs exactly one card by cumulative sums: all gaps are positive since d_i<=k-1. Consequently the number is binom(k+n-4,n-3).

The exact subset with two distinct gap lengths (k>1) has size
    sum_{a | (k-1), (k-1)/a <= n-2} binom(n-2,(k-1)/a).
Indeed the positive defects must all equal a, and some defect is positive. For exactly three distinct gap lengths, the count is
    sum_{1<=a<b<k; x,y>=1, x+y<=n-2, ax+by=k-1}
      binom(n-2,x) binom(n-2-x,y).
No division by a cyclic multiplicity is needed because 0 fixes the start. For k=1 there is one card and one gap length. At the deep rung k=n, if n-1 is prime, the two-gap bank consists of precisely n-2 rooted locations of the solitary deficit n-1. The unrooted card has one unit gap and n-1 gaps n, so it is uniquely a rotation of the n-term progression of step n modulo q. At n=14 there are 12 rooted two-gap locations, not one root-marked card.

## A physical three-gap counterexample (at every n>=4)

Take the speed bank V={1,...,n-3, n(n-2),n(n-1)} and clock t=n/q with q=n(n-1)+1. Its phases, with zero included, have integer numerators
    0,n,2n,...,(n-3)n,(n-3)n+2,q-n.
The gaps in order are n repeated n-3 times, 2, n-1, n. Exactly three distinct gap sizes; both origin gaps n. This is an actual strict local maximum: speed 1 gives an increasing clearance immediately to the right, but speed n(n-1)=q-1 gives a decreasing clearance; the opposite holds on moving left. The other phase distances at t are at least n/q. The killer is a multiple of both n-1 and n and the speed bank is primitive.

These phase cards are not consecutive rotation orbits of any step. Multiply by n^{-1}=1-n modulo q. The transformed n-point set is B union {c}, where B=[-1,n-3] has n-1 sites and c=-n-1. For a nonzero shift s, if B intersects B+s, its intersection has at most n-2 points and s is within n-2 of 0 modulo q. The cross terms involving c cannot occur at such a shift: every circular distance from c to B is at least n (the forward span is n through 2n-2, and q-(2n-2)>=n for n>=4). For other shifts there is no B overlap, and at most two cross terms. Thus for every s!=0, |A intersect (A+s)|<=n-2. An n-term progression with distinct terms would have at least n-1 in its one-step intersection. This proves the failure independently of the converse of Steinhaus.

Example n=14: q=183 and V={1,...,11,168,182}; the marked three-gap chart at 14/183 has no arithmetic-progression interpretation even up to an affine unit map. This is not a claimed global minimum. Indeed at n=14, t=15/183 gives a strictly larger clearance 15/183. The point is that low gap count, marked extreme clearance and the literal covering killer do not alone force the desired configuration.

For a separate true global-maximizing phase counterexample, n=4, V={1,8,12}. Since ||8t|| and ||12t|| equal ||2y|| and ||3y|| with y=4t mod 1, their minimum is at most 2/5: if ||2y||>2/5 then y lies in (1/5,3/10) or (7/10,4/5), on which ||3y||<=2/5. At t=9/20 the three clearances are 9/20,2/5,2/5 and the maximum is 2/5. The phase set including 0 is {0,8,9,12}/20; gaps 8,1,3,8. Its largest shift-intersection is only two (literal difference multiset), so it is not a 4-term progression. This bank covers denominators 2,3,4. This disproves the phase-only converse even with a global maximum of a covering speed bank, not the possible tighter implication restricted to the unknown *minimizing* covering speed banks.

## Exact replay

Enumerated every ordered defect composition for 3<=n<=11, 1<=k<=n, checked total cardinality and the two- and three-distinct-gap formula separately (63 rows, 125475 cards). Checked every nonzero shift of the counterexample residue set for 4<=n<=90 (242962 comparisons), independently confirming overlap <=n-2. Elementary replay pseudocode:
    for each composition d of k-1 into n-2 nonnegative parts:
      histogram[len(set(d+[0]))] += 1
    for each n and s=1,...,n(n-1):
      B = {(-1+j)%q : 0<=j<n-1} union {(-n-1)%q}
      assert sum((x+s)%q in B for x in B) <= n-2
The general proof above is not inferred from these finite checks.

## Source and transfer boundaries

The [signed grid capacity census](https://github.com/eliottcassidy2000/each-problem/commit/97df32fbebb4897feda2adbb36450119d9c00e19) uses cyclic gap compositions with a *lower* gap bound on moving points. Here the same integer composition technique is used in its *upper* gap, explicitly root-marked form; neither model by itself gives the other.
Three archive lenses consulted through the concept atlas: [four integral Pell fibers](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c) (a marked host may preserve one local address without global compatibility), [Gilbreath exact extreme-fold residue-piece budget](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012) (retain ordered pieces, not their count), [Erdos-Straus full-prefix terminal-row density](https://github.com/eliottcassidy2000/math/commit/319d400bf4be8706c3430c9909439661bbc04080) (a first row witness is not an all-height theorem). These are method analogies; not hypotheses of the proof.
No unconditional LRC covering minimum, gap rigidity at that minimum, or general signed-mutual witness theorem is asserted.
