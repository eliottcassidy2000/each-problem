# S186 within-score arc-reversal edge asymptotics

[Actual S186](https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f) script read; its output stops at n=5, before the slow n=6 stage, so conclusions about later tables were not printed in this source.

For a directed arc u→v, the sorted score vector is unchanged by flipping that arc iff out(u)=out(v)+1: the two changed values must swap as a multiset. Under a uniform labeled tournament conditional on u→v, let X,Y be the counts of outgoing arcs to other vertices. They are independent Bin(n-2,1/2). Score neutrality is exactly X=Y, so p_n=binom(2n-4,n-2)/4^(n-2)~1/sqrt(pi n). This counts physical marked flips, not isomorphism loops.

The good boards of [S184](https://github.com/eliottcassidy2000/each-problem/commit/9265ca7474720ec26a99ab57adbe833b5eedb765) have distance >2 from any nontrivial relabeling. The union bound in that proof is in fact exp(-Omega(n)): for s<=n/2, sum n^s poly(n)2^(-sn/4), and for larger s exponential in n². Likewise the nonidentity terms of the Burnside class count are exponentially small. Hence the complement of good boards has exponentially small probability in both label-uniform and class-uniform sampling. On good boards each physical arc is a distinct nonself target. Moving to class-uniform sampling changes the mean neutral count by at most exponentially small times M: good classes all have the same n! labelings and the total mass of bad classes is exp(-Omega(n)). Summing over classes, dividing by two, gives
E_within(n) = (M/2) V_n [p_n+O(exp(-c n))]
for some c>0. Similarly E_cross(n)=(M/2)V_n[1-p_n+O(exp(-c n))].
Thus among simple class edges the within-score proportion is asymptotically 1/sqrt(pi n), DECREASING, not increasing, although the absolute count grows rapidly.

A useful distinction: the score-pair L1 distance 2 is only a necessary condition between class endpoints; it gives no adjacency among a generic pair sampled independently. Also complement preserves H, so cannot exchange increase with decrease when the orientation is defined by H; S186's up/down counts used arbitrary class index order, not an invariant directed edge statistic.
