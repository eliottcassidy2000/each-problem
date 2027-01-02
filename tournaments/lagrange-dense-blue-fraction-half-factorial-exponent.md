# The largest blue fraction has logarithm −(n/2) log n + O(n) above the quarter semidegree line

A Hamilton path is blue when reversing its list is an anti-automorphism. Let B count such paths and H all Hamilton paths, **including those that do not close**. This is the literal [reflection observer](https://github.com/eliottcassidy2000/each-problem/commit/d7bd48d786c0c95a345b25c4399e40e530184098), not the edge color in a metagraph. The ratio is unchanged on passing to automorphism orbits since the action on full lists is free.

**Theorem.** For fixed $0<\epsilon<1/4$, the maximum of $B/H$ over tournaments of order n with minimum in- and out-degree at least $(1/4+\epsilon)n$ satisfies
$$\log \max(B/H)=-\tfrac12 n\log n+O_\epsilon(n).$$
The same holds for the regular odd and nearly regular even classes separately (degrees as equal as possible). In particular even on the board most favorable to reflection in any such class, almost every path is nonblue. We do not claim the same uniform estimate among arbitrary strong tournaments.

## 1. Reflection costs half a factorial

For any tournament on n vertices its automorphism group has size at most $4^n/(n+1)$. Induct starting at zero. If intransitive, restrict to an orbit and its complement of sizes a,b; the product of the two inductive bounds suffices since $(a+1)(b+1)\ge n+1$. If transitive it is regular, and a point stabilizer acts faithfully on its two shores combined. Their sizes are both $(n-1)/2$. Orbit-stabilizer gives the upper bound $n4^{n-1}/((n+1)/2)^2\le4^n/(n+1)$.

Anti-automorphisms, if any, form one coset. A list reversal is an involution with $m=\lfloor n/2\rfloor$ exchanged pairs, with one fixed site in odd order. Each such permutation determines at most $2^m m!$ possible lists: choose and order the first half. Thus
$$ B\le 4^n 2^m m!/(n+1). $$

## 2. A linear factor from the quarter line

Let $\delta$ be the smaller of the two minimum degrees. For sufficiently large n under the stated hypothesis we show that the adjacency matrix contains a zero-one submatrix in the entrywise sense with every row and column sum
$$d=\lfloor\epsilon^2 n/16\rfloor.$$
Indeed the integral bipartite flow cut condition is
$$ e(X,Y)\ge d(|X|+|Y|-n) $$
for all sets of row and column indices, counting arcs from X to Y. This follows by capacity d at the two terminal layers and unit capacities on allowed entries. Suppose $|X|+|Y|>n$. Transpose if needed to make $a=|X|\le |Y|$, and put $c=n-|Y|<a$, $t=|X\cap Y|$. In particular $c\le\min(a,n-a)$.

If $t\ge\epsilon n/2$, arcs within the common set give $e(X,Y)\ge\binom{t}{2}\ge\epsilon^2 n^2/16$ for $n\ge4/\epsilon$. Otherwise the $a-t$ rows also in the complement of Y cannot use both directions of their mutual pairs or the diagonal. Hence
$$
e(X,Y)\ge a(\delta-c)+\binom{a-t+1}{2}
\ge a(\delta-c+a/2-t)\ge a\epsilon n/2
$$
because $c-a/2\le n/4$. Both estimates suffice since the excess is $a-c$. For a regular board take its actual degree as d instead.

## 3. Cycle covers give full paths at exponential loss only

By the [van der Waerden permanent theorem, also a special case of Gurvits](https://arxiv.org/abs/0711.3496), normalizing the d-factor by d gives at least $n!(d/n)^n$ directed cycle covers. Each such cover can be recorded as a Hamilton path and a **noncrossing set partition** of its positions.

Start by opening one cycle. To add a new cycle C, append it if the path's last vertex beats some member of C, or prepend it if some member beats the path's first vertex, choosing the cut accordingly. Failing both, the first vertex dominates all of C and the last loses to all of C. At the first transition from a vertex dominating C to a vertex not dominating C, insert C ending at a vertex beating that second vertex. Its cyclic successor is the start, beaten by the first vertex.

Every inserted cycle is contiguous when inserted. Later insertions can split it but never cause interleaving of two blocks in the pattern ABAB. The final partition into cycles is noncrossing and the directed order of each cycle is its subsequence order, closed back to the start. Thus any deterministic tie-breaking gives an injection. At most $4^n$ partitions are possible: mark at each position whether its block starts and whether it ends. Reading from left to right, open the new block if marked, assign the position to the top open block, then close if marked. Noncrossing forces the stack rule, including for singletons.

Consequently
$$H\ge 4^{-n} n!(d/n)^n,\qquad
 B/H\le\frac{16^n 2^m m!}{(n+1)n!}(n/d)^n.$$
This gives the claimed upper exponent by Stirling. In particular the number of nonblue paths is $\exp(n\log n+O_\epsilon(n))$ uniformly in this regime.

## 4. Both parity scales are attained

We need the following completion fact. The indegrees of any tournament A occur as row sums of a symmetric zero-one matrix, with diagonal entries allowed and counted once. One direct construction is by induction: take the sorted target sums in decreasing order. The transitive score vector $(m-1,m-2,\ldots,0)$ dominates them since the bottom j entries have sum at least $\binom j2$. It has the symmetric realization $[i+j\le m]$ for one-based indices. To decrease one larger sum by one and increase a smaller by one, pick a column where the larger row has 1 and smaller row 0 and perform the transfer symmetrically. Outside the two indices this replaces one edge by another; in the two exceptional columns it replaces a loop by the mutual edge or vice versa. No other sum changes.

For completeness, whenever the current sorted vector differs from the target, use the first differing index i (a surplus) and the first subsequent deficit j. The sums at i,j differ by at least two since the target is sorted. All partial sums from i through j−1 had at least one unit slack. After transfer and re-sorting, domination is preserved and the square sum strictly decreases. This terminates, and relabeling gives the prescribed order.

For odd $n=2m+1$ take a tournament A of order m with at least $m!/2^{m-1}$ Hamilton paths, by averaging independent fair orientations. Place its converse on a mirrored copy, add a center c, and direct A to c and c to the mirror. Use the symmetric matrix above for the edges $i\to j'$ from A to the mirror. Swapping copies is an anti-automorphism. Each original vertex has outdegree $d_A^+(i)+1+d_A^-(i)=m$, hence the whole tournament is regular. Every path of A followed by c and its reflected reverse is blue.

For even $n=2m$ with $m\ge2$ take such an A of order $m-1$ and append a sink v. Mirror the enlarged board, use the original symmetric matrix for A and extend it by a row and column of all ones for v. Do not add c. Original vertices now have outdegree m, mirrors $m-1$. Every path of A followed by v, its mate, and the reflected reverse path is blue. Since $H\le n!$ these two lower constructions give the matching logarithmic exponent.

The mirror construction controls scores as well as a [prescribed reflection](https://github.com/eliottcassidy2000/each-problem/commit/c445a7dde659dd350491700133c0501131caf2a2). It does not determine the optimal exponential constant or settle the small-order extremum outside this density range.