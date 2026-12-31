# Marked-score P5: exact cut register and sharp universal cap

Source: Glazer, [Borel prognostics](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex), P5 concerns nullity rather than numerical independence. This extends the finite regular/near-regular disjoint-bank completion discussion to a fixed *named* even score shore, not the unmarked even ensemble.

Let N=2m, fix m low sites L (desired outdegree m-1) and m high sites (desired outdegree m). Partition all sites into disjoint banks B_i (unused sites are singleton banks), with b_i=|B_i| and l_i=|B_i∩L|. For each vector 0≤x_i≤b_i of integers put s=Σx_i. Every choice of internal tournaments on these banks extends to a tournament with this fixed score vector iff
$$
2\sum_i x_i(b_i-x_i)+2\sum_i\min(x_i,l_i)\le s(2m+1-s). \tag{1}
$$
for every such vector.

Proof. The required number of arcs out of a subset S is
d(S)-binom(s,2)=s(2m+1-s)/2-|S∩L|. Given the prescribed arcs, completion exists exactly when the number of prescribed arcs out of every S is no larger than this number. To see sufficiency, orient the remaining edges by assigning one tail per edge to a vertex with its remaining outdegree demand: bipartite integral max flow, or Hall with repeated vertex slots, says that the demand on each S is at least the number of unassigned edges internal to S. Equivalently, applying the complement gives the displayed cut condition. Since the full demands sum to binom(N,2), the flow saturates all demand. For a fixed x, the largest possible number of prescribed outgoing arcs is Σ x_i(b_i-x_i), attained by orienting every internal crossing outwards. The largest possible low count is Σ min(x_i,l_i), attained independently by the selection of the actual S. Hence (1) is necessary as well as sufficient. A max-plus convolution over bank choices computes the left-side maximum for each s in O(N²) integer operations (the sum of the products of current prefix size and bank size is O(N²)).

**Uniform marked cap.** If every b_i≤m-1, then every set of internal cards extends, for every choice of fixed low labels. Indeed, by Cauchy,
Σ x_i(b_i−x_i)≤(m−1)Σ(x_i−x_i²/b_i)≤(m−1)s(2m−s)/(2m).
Consequently s(2m−s)−2Σ x_i(b_i−x_i)≥ s(2m−s)/m≥min(s,2m−s). Meanwhile 2|S∩L|−s≤min(s,2m−s), since |L|=m. This proves (1).

**Sharp boundary, two full m-banks.** For m≥2, arbitrary internal cards on A,B of size m each extend iff the low labels are precisely one full bank. If each bank contains a low site, select one such site per bank and prescribe them as internal sources. Both already have outdegree m−1, so their mutual arc cannot be oriented. Conversely if A=L, write x=|S∩A| and y=|S∩B|. The cut bound reduces exactly to (x−y)²≥x−y, true for integers.

Each single prescribed m-card is individually extendable for ANY low labels. To prove this, leave all other sites unconstrained. Take s≤m and x=|S∩B|. The forced cut out has size at most x(m−x); the worst desired outgoing cut is s(2m−s−1)/2, nondecreasing on integer s≤m, hence at least x(2m−x−1)/2≥x(m−x). For s>m use the same argument with the complement and exchange low/high labels, bounding the identical maximum forced cut. Thus the two-source obstruction is a genuine nonnull/non-null P5 failure, not an individually forbidden card.

The fixed-score even ensemble therefore fails disjoint-bank P5 for some two banks already at n=4 (m=2), whereas the unmarked even ensemble has the different threshold established by the peers. This is a finite marked analogue only, not a claim of qualitative Borel representation or numerical independence.

## Full closed-form classification (strengthening)

If exactly one bank has size m and all other banks are smaller, arbitrary named score labels still allow every internal card bank. Group the smaller banks into two nonempty groups of total sizes a and m-a, and call their union R. Put x=|S∩B|, y=|S∩R|, d=x-y, s=x+y. The unprescribed edges between those two groups of R include a complete bipartite cut of size at least min(y,m-y): for y≤m/2, if both groups have unselected vertices, each selected vertex contributes at least one crossing; if a whole group has been selected, the crossing count is at least m-y≥y. Complement handles y>m/2. Thus the maximum possible forced outgoing cut is at most x(m-x)+y(m-y)-min(y,m-y).

For s≤m the unmarked cut slack, after doubling, is at least d²+2min(y,m-y)≥s. If y≤m/2 this is just d²≥d. Otherwise x≤m-y<y, and s−2(m-y)≤2y-m≤y-x≤d². The complement gives slack at least 2m-s when s>m. This pays the entire possible low-label penalty 2|S∩L|−s≤min(s,2m-s), proving (1).

If a bank has size ≥m+1, it contains a low label (there are only m high labels); make that site an internal source, violating its required score m−1. Together with the two-m-bank obstruction, the exact universal classification is therefore: all banks have size ≤m, and if two size-m banks occur, each is a homogeneous score shore. This is stronger than the simple m−1 bound and applies for any partition and any marking.
