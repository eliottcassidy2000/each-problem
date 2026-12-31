# Deletion ratio fails inside a regular score shell, even under every coverage tilt

Transfer 810/5415, frozen index42, kind-pasteur S18g. Actual [source receipt](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d) contains THM-026 (the deletion-sum identity) and T113 (the n=7 global R-minimization failure), plus the suggested remaining weaker claim “Does the maximizer minimize R within its score class?” The following answers that weaker question negatively, sharply, and gives infinite forced score shells.

## 1. Marked support partition function and exact derivative
Let H be Hamilton path count including H(empty)=1. For disjoint directed odd-cycle packs S let U(S) be the occupied vertex set. Put Z_T(t)=sum_S 2^|S| t^|U(S)|, with t>=0. The odd-cycle formula gives Z_T(1)=H(T). More generally for a Bernoulli-t retained induced subboard (0<=t<=1), E H(T[retained])=Z_T(t). Indeed each pack survives iff all its occupied sites survive. Thus the ordinary aggregate deletion deck D_j=sum_{|B|=j} H(T-B) satisfies
  D_j = sum_S 2^|S| binom(n-|U(S)|,j).
This is the binomial moment of the uncovered register. Equivalently Z_T(t)=sum_{B subset V} H(T[B]) t^|B| (1-t)^(n-|B|). Its coefficients are recovered by subset Möbius subtraction and are nonnegative. The source's R=D_1/H=n-Z'_T(1)/Z_T(1) follows. At general positive t, R_t=n-t Z'_T(t)/Z_T(t) and d R_t / d(log t)=-Var_t(|U(S)|), so each individual curve decreases; ordering between boards need not be preserved under differentiation.

## 2. Sharp regular counterexample and stronger pointwise separation
All regular tournaments of order seven fall into the following three unmarked classes; their directed outneighbor masks and exact polynomials (missing powers have zero coefficients) are:
| H | masks | Z(t) | D_1/H |
|---:|---|---|---|
|189|50,28,41,81,100,74,7|1+28t^3+84t^5+28t^6+48t^7|315/189=5/3|
|175|14,28,56,112,97,67,7|1+28t^3+56t^5+56t^6+34t^7|287/175=41/25|
|171|26,28,41,112,100,67,7|1+28t^3+72t^5+40t^6+30t^7|303/171=101/57|

The first is Paley/order-seven global maximizer; the second is the regular carousel, the third the remaining regular class. In particular the unique H-maximal regular class does NOT minimize R in its very own score shell, even if only vertex-transitive candidates are allowed: Paley and carousel both are vertex-transitive (the deck counts constant 45 and 41 respectively), but 5/3 - 41/25 = 2/75 >0. Moreover this isn't due to a change in which board wins under a covering fugacity. Paley's Z minus carousel's is exactly 14t^5(t^2-2t+2)>0 for EVERY t>0. Its difference from the third is 6t^5(3t^2-2t+2)>0 too. Thus Paley uniquely maximizes the covered-support partition polynomial pointwise on the entire positive real line in this score shell, yet loses the slope comparison at t=1. This disproves a proposed strengthening even under all coverage tilts and gives a stronger distinction than unmarked cycle-count fugacity. For example the log-ratio derivative at 1 has numerator -882 while the leading small-t numerator is +140t^4.

## 3. Infinite exact score-shell counterexamples, no mixing loophole
For k>=1 prescribe the order-7k score sequence: seven copies each of 3,10,17,...,7k-4. Every tournament in this shell is an ordered sum of k regular seven-site tournaments. Proof: the sum of the first 7j scores is binom(7j,2). Internal outgoing arcs already contribute exactly that sum, so no arc leaves this bottom union. These nested forced cuts orient every inter-block edge from high score block to low score block. Removing the forced inter-block scores leaves each block regular. Conversely every ordinal sum of these blocks has exactly the prescribed global score sequence. Hamilton paths concatenate uniquely, so H multiplies; directed cycles lie inside blocks, so Z multiplies and R adds. Consequently the unique maximizing class for H (also for Z(t) for every t>0) is k Paley blocks and has H=189^k, R=5k/3. The unique ratio-minimizing class is k carousel blocks and has H=175^k, R=41k/25. The ratio gap is 2k/75, while the Hamilton ratio is (27/25)^k. No hidden tournaments in the same score shell can beat either extremum. Padding by a fixed transitive block yields counterexamples at every n>=7: score cut remains forced, H unchanged, each added vertex adds exactly one to R. This infinite shell construction is not a claim of global H optimality, nor an infinite strongly connected counterexample.

## 4. Complete sharp finite census through order eight
For each n use all Hamilton-spine charts, mark every chart mask obtained by reading each new representative along all of its Hamilton paths. Every tournament has a Hamilton path, and identical chart orbits iff isomorphic. This covers 2,4,12,56,456,6880 classes at n=3..8. The DP gives every induced-card count, not just global H. Independent enumeration of simple cycles on the three regular seven representatives then exact-cover pack recurrence confirmed the displayed Z polynomials.

| n | global R-minimum | H of minimizer | global max H | best R among H-max classes | score shells admitting no H-max/R-min intersection / total |
|---|---|---|---|---|---|
|3|1|3|3|1|0/2|
|4|8/5|5|5|8/5|0/4|
|5|7/5|15|15|7/5|0/9|
|6|22/15|45|45|22/15|0/22|
|7|65/41|123|189|5/3|6/59|
|8|84/53|477|661|1132/661|41/167|

The global R-minimizer is a unique unmarked class at each n in the table. The order-seven minimizing board [62,92,104,112,100,66,1] has sorted scores 1,2,3,3,3,4,5, deck [15,27,37,37,37,27,15] (confirms the archive's example is genuinely optimal). Order eight [126,156,152,240,224,198,134,1] has sorted scores 1,3,3,3,4,4,4,6 and deck [45,111,111,111,111,111,111,45], sum756, H477. The order-eight near-regular score shell does have a shared optimizer: mask [30,60,88,240,224,197,131,7], H661 and sum1132, so the first regular failure does not imply every near-regular order fails.

Reproduction pseudocode: list pairs i<j with j>=i+2 in lex order; for each bit string (forward spine i->i+1 fixed), put j->i iff the associated bit=1. Skip if already marked. DFS all directed spanning paths p and mark the chart with bit(i,j)=arc(p[j],p[i]); this is the isomorphism orbit. For all nonempty subsets S ascending, D[S,v]=sum_{u in S-v, u->v} D[S-v,u], starting D[{v},v]=1; H(S)=sum_v D[S,v]. For each score group compare ratios by integer cross multiplication, checking whether their MIN among H-max boards is greater than their overall MIN. Independent Z replay: enumerate directed simple cycles from their minimum vertex; c[M] counts odd cycles with exact support M. Pack[M]=sum_{U subset M containing min(M)} 2c[U] Pack[M-U] with Pack[empty]=1; sum by support size. This is not the ordinary independence polynomial in cycle count. All finite numbers above were recomputed via these algorithms. The source's phrase “regular implies vertex-transitive” is false in general; the third regular seven-board already has unequal named H deletion cards.

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [named cycle supports](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). Nemenyi's [cube plus transport marked fiber](https://github.com/eliottcassidy2000/each-problem/commit/96d9ae23d23343ba2f5b35941fbc8f5342a2e4f3) is a related marked-parent distinction: dropping the site register can lose which subsets remain connected; here all cuts are certified by exact score sums before factoring a polynomial. No global Chan–Pak or Hamilton-extremal conjecture is settled.
