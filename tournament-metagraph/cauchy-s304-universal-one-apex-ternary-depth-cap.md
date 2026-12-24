# S304: universal finite ternary depth of induced one-apex tournaments, even with switching apexes

Source [S304 physical ternary fork](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session304_collatz_peeling_20261113/README.md). The archive excludes one active insertion for the negative digit, and a fixed two-birth negative itinerary. We strengthen to a sharp one-birth bound with equality classification and a universal finite cap for arbitrary MIXED digits, arbitrary birth sizes and changing apex marks.

A strong one-apex tournament is a directed apex over a transitive spine of width L, encoded by a binary word starting 1 and ending 0. Its H−1=U is weighted inversions 1 before 0, weights W(1)=2, W(d)=2^(d−1) for d≥2.

## Sharp one-birth bound
Every one-vertex induced extension which remains strong one-apex satisfies H'≤3H−4. Equality precisely in a spine representation with one old 1 and a new 1 adjacent to it at the start, or the reverse-complement case (one old 0, new 0 adjacent at the end).

To see this for insertion of a 1 inside the active word after its first 1, write U'=U_old' + V where V is new inversion weight. Each old inversion increases at most twofold; and at least one old adjacent 10 retains weight2 whether or not it crosses the insertion cut. Thus 2U−U_old'≥2. Map each new inversion to the corresponding inversion from the first old 1, whose original distance is at least the new distance. This injects with weakly larger weight, hence U−V≥0. So 3U−U'≥2. Equality forces U−V=0, hence all old inversions are from the first 1 (any other 1 has an inversion with the final zero) and the new 1 precedes every zero. This is the claimed adjacent insertion, and the adjacent 10 supplies exactly the deficit2. If the new 1 is inserted immediately before the first old 1, old inversions are unchanged and each new inversion has at most twice its corresponding old first-1 weight. The adjacent old 10 (if all inversions are from that first 1) does not double; if any other old 1 exists then the missed weight costs at least4. This gives the identical sharp bound and equality condition. A new 1 after the last old vertex cannot make a strong word. A new 0 is handled by reverse-complement.

Allowing apex changes does not weaken the proof: an apex of the larger tournament cannot be newly born, because deleting it would leave the old nontransitive tournament as an induced subgraph of a transitive tournament. Therefore the new apex is an admissible apex of the old tournament too. In that shared representation the transitive order of the old spine is inherited exactly, and the extension is one insertion. This same observation works for arbitrary induced extensions (even if the apex chosen at different stages varies).

## Universal four-step cap
Consider ANY sequence of induced strong one-apex extensions such that H_(j+1)∈{3H_j−2,3H_j,3H_j+2}. Each stage necessarily adds at least two vertices, by the sharp bound (zero births cannot increase H). This is independent of the number of new vertices allowed, and does not assume a fixed apex.

For every strong one-apex width L, the endpoint inversion gives H−1≥2^(L−2), while the sum over all pair weights is <2^L. Because H−1 is even, H+1≤2^L. Since H_(j+1)+1≤3(H_j+1) and L_j≥L_0+2j, we obtain
  2^(L_0+2j−2) ≤ H_j−1 < H_j+1 ≤ 3^j 2^L_0.
Hence (4/3)^j<4, forcing **j≤4**. The same conclusion holds with more than two births per stage and irrespective of which signed ternary digits were chosen. An infinite induced one-apex ternary itinerary is impossible; the source's three physical fork digits must eventually escape this class to renew.

This is not an assertion about arbitrary one-apex graphs at unrelated orders, ordinary Collatz, or general tournament induced extensions.

## Lower witness and tighter searches
Three steps really occur at one fixed apex:
  10 → 1010 → 100010 → 10001110,
  H=3→9→27→81.
Each arrow inserts two bits as a subsequence and is exact multiplication by3; all words are strong. The universal maximum is therefore either three or four.

If four steps occur, all four must add precisely two vertices: the height inequality also gives L_4−L_0≤floor(4log_2 3+2)=8. Exhaustive starting active words of width 2,...,14, branching over every two-bit insertion whose count is a ternary digit and pruning when terminal height cannot reach the minimum, found no length-four path; the global four-step possibility remains open. The search allows apex switching: any alternate apex is a spine vertex that belongs to every cyclic triangle, hence to every inversion pair. All inversions must share one endpoint, so the strong word is 10^(L−1) or 1^(L−1)0; changing to the other endpoint gives the opposite word. At L=2 the three triangle apex choices yield the same word. These are exactly the switches included. Width 2 considered separately; widths 3–14 visited 8232 memoized states. This is finite evidence, not a global sharpness claim.

## Checks and bridges
Full one-bit insertion census across all active widths 2,...,14: 212992 cases, 52 attaining the bound, every equality precisely the described family. Reproduce with the binary prefix recurrence H←H+(1−e)(X+b), X←2X+e, b←e. Two-bit enumeration tests actual subsequences and the same exact H recurrence.

S302 scale-eight interface, S303 ternary-run saturation, S259 sum-product transport are the archive roots. Hardy's mixed-sign three-step arithmetic bypass provides a route on integers; the new universal cap4 supplies an explicit geometric obstruction to realizing a long ternary route entirely in the one-apex architecture. Euler's ordered square-sum encoder and Lagrange's branching carry graph distinguish finite legal words from an actual infinite lift. A physical renewal must leave the one-apex class, not just vary the choice of sign or the marked apex.
