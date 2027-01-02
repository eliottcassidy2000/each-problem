# Strict integer Hamilton core: the singleton budget suffices after deleting the singleton-SCC obstruction

For a tournament on $n\ge2$ named vertices let $H(S)$ be its induced Hamilton path count. The [Hamilton game](https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030) admits an integer vector $x$ with
$$
 x(V)=H(V),\qquad x(S)\ge H(S)+1\quad(\varnothing\ne S\subsetneq V)
$$
if and only if it has **no singleton strong component and $H(V)\ge 2n$**. Thus every strong board of order at least six qualifies. Among boards with several nontrivial strong components and no singleton, only the ordered join of two directed triangles fails.

This uses the integral tight-set and reserved-pack arguments. The additional steps are a nested-subtournament lower bound on *crossing triangles*, and an accounting of cross-component triangle pairs. They remove the need to test partitions or to assume pair co-support within a strong four-vertex component.

## Input and partition criterion

By the [odd-cycle collection formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-002-ocf.md), on nonempty sets $H(S)=1+W(S)$ where $W$ sums the weights $2^{|P|}$ of all nonempty disjoint packs of directed odd cycles supported inside $S$. For a partition into $q\ge2$ nonempty blocks let $W_\times$ count the weight of packs not wholly inside one block. Adding the requested inequalities gives $W_\times\ge2q-1$, hence $W_\times\ge2q$ by evenness. The singleton partition requires $H(V)\ge2n$. A singleton SCC lies on no cycle, so deleting it leaves $H$ unchanged and makes even ordinary feasibility impossible.

Here are the needed elementary cycle facts. Every vertex in a nontrivial strong tournament belongs to a triangle: some arc must pass from its out-shore to its in-shore. A nonspanning cycle can be extended in length by one while retaining any one specified cycle vertex. Insert a mixed outside vertex, if present. Otherwise each outsider dominates or is dominated by the entire cycle, and strong connectivity forces an arc from the latter shore to the former. Replace a nonmarked vertex of the cycle by that ordered pair. This proves vertex pancyclicity and, by stepping down through induced subtournaments on cycles of codimension one, yields a nested chain of strong subtournaments of all sizes from three up to the whole strong component.

To see sufficiency of the partition criterion, take two odd-cycle packs covering $V$ jointly and sharing a root vertex. In every odd SCC use a spanning cycle twice, in every even SCC use two cycles of length one less than its order with different omitted vertices (choose the second cycle through the first omission). Combine across components. Reserve one unit from each pack, or two from a coincident pack, leaving nonnegative integer weights $W'$. The modified function $g(S)=2+W'(S)$ on nonempty sets is intersecting-supermodular, by the support-indicator formula. Its crossing weight is at least $2(q-1)$ for every partition, so every partition has sum of $g$-values at most $g(V)$.

Start with large integer payments dominating $g$ and decrement individual coordinates as long as feasible. Singleton lower bounds ensure termination. Each vertex now lies in a tight set, and intersecting tight sets have tight union, so maximal tight sets partition $V$. Hence total payment is exactly $g(V)=W(V)$. Add one unit to the common root. A proper coalition can contain at most one of the reserved packs, and if it contains one it receives the root correction. The result meets the required integer inequalities.

## A strong component

Fix a partition into $q\ge2$ blocks of a strong $m$-vertex tournament. A nested strong chain starts with a triangle. At each later step choose a triangle containing the newly added vertex in the new subtournament. This gives $m-2$ distinct triangles.

* If $q=m$, all are crossing.
* If $q<m$, **at least $q-1$ are crossing**. If the initial triangle represents one or two blocks, count each fresh block on arrival, plus the initial triangle when it already crosses. If it represents three, these charges give $q-2$. Now charge also the first arrival repeating any block. All earlier vertices were in different blocks, so the two old vertices in its triangle belong to different blocks. This is a new crossing triangle.

When $m\ge5$ and $q<m$, choose a vertex of a smallest block. A longest odd cycle through it has length at least $m-1$, hence crosses, and is not one of the triangles. This gives the full $2q$. For $q=m$ use the assumed singleton budget. In fact for $m\ge6$ that budget holds automatically: a 5-cycle exists and a second 5-cycle through a vertex outside the first exists. Together with the $m-2$ triangles this gives $H\ge1+2m$. At orders three and four the counts are 3 and 5 (in the strong four-board, the scores must be $1,1,2,2$, hence exactly two cyclic triples). At five the singleton condition is the only test left.

## Several components, including strong fours

Let $c\ge2$ be the number of strong components, all nontrivial. Let $q_i$ count the blocks meeting component $i$, $u_i$ its number of crossing triangles, $t_i$ its total number of triangles. We have $t_i\ge m_i-2\ge1$. For a split component ($q_i>1$) the chain gives
$$u_i\ge\max(1,q_i-2),\qquad q_i\le u_i+2\le3u_i.$$
Use units of half-weight: individual triangles count one and pairs in distinct components count two. Distinct pairs are distinct packs. If no component splits, choose one triangle per partition block and pair the chosen ones across blocks. This gives $2\binom q2\ge q$.

If some component splits, write $s$ for the number split. Each pair of components contributes at least $u_i+u_j$ half-weight units from crossing pairs: match every crossing triangle on each side with a fixed triangle on the other. A duplicate uses at most two charges. When just one component of the pair splits, this leaves at least one extra unit. Thus
$$ W_\times/2\ge c\sum_i u_i+s(c-s).$$
For $c\ge3$ this is at least $\sum_i q_i\ge q$.

Let $c=2$. If both split, the crossing pairs alone supply at least $2u_1u_2$ units besides $u_1+u_2$. If $u_1u_2\ge2$ this pays the two additive twos in $q_i\le u_i+2$. Otherwise $u_1=u_2=1$. If either component has at least two triangles, pair them with the crossing triangle on the other side for at least four units, again sufficient. If only component 1 splits, the total is at least $(1+2t_2)u_1$ against $q\le q_1+1\le u_1+3$. This works unless $t_2=u_1=1$ and $q_1=3$. In that case $q_1=m_1$ by the stronger nonsingleton-partition estimate, so $m_1=3$.

The only leftover in either case has both components of order three. Its count is $3\cdot3=9<12$ because no cycle crosses the SCC order. This proves the criterion, including the even-order and mixed-component cases.
