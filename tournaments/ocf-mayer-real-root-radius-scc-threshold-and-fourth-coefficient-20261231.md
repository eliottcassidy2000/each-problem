# S7 transfer: exact OCF Mayer radius thresholds, quadratic strong-order scale, and fourth coefficient

[June 15 S7](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b) and [THM-517](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-517-ocf-mayer-cluster-expansion.md) distinguish distinct-site graphical integrals from the analytic logarithm and leave OPEN-Q-100(a′), the proposed R<1/2 in the presence of any conflict edge, plus the fourth integral. Both questions admit exact answers. We also obtain a sharp-order all-n result for strong tournaments, without asserting a particular exact extremizer for every size.

## 1. The first real negative root is the closest one

For a finite graph G let Z_G(z)=I_G(z) be its independence polynomial, and r_G the least positive p with Z_G(-p)=0; put r_empty=∞.

**Lemma.** Every nonempty graph has finite r_G; its smallest root modulus is r_G. Induced deletion never decreases r, and strictly increases it for every proper induced subgraph of a connected G. Edge addition never increases r; it strictly decreases it when the original graph is connected.

Proof of real-root and induced-deletion order by induction. For a disconnected graph take the minimum over connected factors. For connected G and a vertex v, each component of G−v contains a neighbor of v. Removing the neighbors therefore strictly increases each component's first root by the induction hypothesis. The deletion identity
Z_G(-p)=Z_(G−v)(-p)−p Z_(G−N[v])(-p)
gives a strictly negative value at r_(G−v), and value 1 at p=0, proving r_G<r_(G−v); singleton is immediate. Iteration and factorization prove general induced monotonicity. For complex |z|≤p<r_G an induction using the same deletion identity gives
|Z_G(z)/Z_(G−v)(z)| ≥ Z_G(-p)/Z_(G−v)(-p)>0.
Indeed the quotient is 1+z Z_(G−N[v])(z)/Z_(G−v)(z), and the second ratio is a product of inverse deletion ratios for individual neighbors, each bounded in modulus by its positive real counterpart by induction. Triangle inequality proves the displayed bound, hence the disk is zero-free and −r_G is closest.

Adding a missing edge uv subtracts z² Z_(G−N[u]−N[v])(z) from the independence polynomial. At z=−r_G this residual polynomial is nonnegative by induced monotonicity, and positive if G is connected, proving the asserted comparison. The analytic logarithm about 0 has radius r_G.

## 2. Tournament thresholds

Let Ω(T) have one vertex per actual directed odd cycle, with conflict edges for overlapping support. Its connected components are precisely the odd-cycle carriers of nontrivial tournament SCCs, by [the independently proved SCC-conflict lemma](https://github.com/eliottcassidy2000/each-problem/commit/71738868e471657a240e87cbafcc1704b457a162). Cycle conflict across SCCs is impossible. A directed triangle gives K1 and a strong four-board gives K2 (exactly two intersecting triangles).

Consequently:
- transitive T has Ω empty and logarithm radius ∞;
- a nontransitive tournament with largest SCC size 3 has radius 1;
- largest SCC size 4 gives exactly 1/2, not strictly less. This is the missing equality case in OPEN-Q-100(a′).

Every strong tournament of size≥5 has an induced strong five-board by [Moon's pancyclic theorem](https://doi.org/10.4153/CMB-1966-038-7). It has ≥3 triangles and a directed 5-cycle; every two odd cycles on those five sites intersect, so Ω contains a K4, giving radius ≤1/4. The bound is attained by the five-site directed-adjacent path tournament in section 3; its four odd cycles all conflict. A larger SCC has strictly smaller radius than that of its induced five-board, since an extra vertex lies on a triangle and the SCC-conflict component is connected. Thus no radii in (1/4,1/2) occur.

The next sharp strong-order maximum, at six sites, is 3−2√2. Write M for the number of odd cycles and B for disjoint triangle pairs. The polynomial is 1+Mz+Bz² and B≤floor(M/2), because in six sites disjoint triangles are complementary. A strong six-board has ≥4 triangles and ≥2 five-cycles: both follow from Moon, or from the score extremum plus vertex-pancyclicity. Thus M≥6. If M≥7 then even B≤M/2 gives radius 2/(M+sqrt(M²−4B)) ≤2/(7+sqrt(35))<3−2√2. If M=6 then exactly four triangles and two five-cycles occur. The score multiset is 1,1,2,3,4,4: strong degrees lie in 1..4, at most two of each extreme (three degree-one vertices would have no exit), and c3=4 forces exactly four extrema by the score-square formula. B≥2 would count two disjoint partitions among the four triangles, hence every vertex would be in exactly two triangles. A degree-one vertex belongs to as many triangles as its sole out-neighbor's outdegree (all other vertices beat it). Both degree-one vertices would thus point to the unique degree-two vertex, impossible given their mutual edge. So B≤1, giving radius ≤3−2√2.

Equality actually occurs on the six-site board with out-neighbor bit masks [38,8,2,5,15,30] (zero-based vertices), whose odd cycles are (0,1,3),(0,5,3),(0,5,4),(1,3,2),(0,5,2,1,3),(0,5,4,1,3). The sole disjoint pair consists of (0,5,4) and (1,3,2). Its polynomial is 1+6z+z². All strongly connected boards of order≥7 contain a strong six-card and have strict radius loss beyond its radius. A literal census of 32,768 labeled six-boards, 22,320 strong, produced 720 equality boards at (M,B)=(6,1). The analytic extremum does not depend on this census.

## 3. Radius for strong tournaments has exact inverse-square order

For any strongly connected n-board, all its odd cycles of length>n/2 form a clique. Moon's lower bound counts at least n−k+1 cycles for each length k, so the clique has at least Σ_(k odd>n/2,k≥3)(n−k+1)=(1+o(1))n²/16 vertices. Induced monotonicity gives r≤(16+o(1))/n².

A matching-order construction is Moon's path board: all adjacent arcs point forward, and all nonadjacent arcs backward. Every directed simple cycle is exactly the ascending traversal of a contiguous interval of length≥3 (start at its least vertex: only the next vertex can be a larger out-neighbor, and once earlier vertices have been visited a backward arc can only close to the starting vertex). The odd-cycle conflict graph is therefore the interval intersection graph of all odd-length intervals of length≥3.

For this board Z_n(z) counts collections of disjoint such intervals; the leftmost site is unused, or a selected odd interval starts there. Hence Z_0=1,
Z_n=Z_(n−1)+z Σ_(odd ℓ≥3,ℓ≤n) Z_(n−ℓ),
and the ordinary generating function in t is
1/[1−t−z t³/(1−t²)].
Writing Z_n=Σ α_k(n)z^k gives
α_k(n)=[t^(n−3k)](1−t)^(-(2k+1))(1+t)^(-k)
∼ n^(2k)/[2^k(2k)!] for fixed k (the pole at t=1 dominates).
Also α_k(n)≤binom(n,2k) by the distinct ordered endpoint marks of the chosen disjoint intervals. Therefore by the uniform factorial majorant
Z_n(-x/n²) → cos(sqrt(x/2))
locally uniformly in complex x (the right hand side is an entire even-power series in sqrt x). Its first positive zero is π²/2. Uniform convergence on smaller disks and sign change on the real line about this simple root, together with section 1, establish n²r(T'_n)→π²/2.

Thus the maximum Mayer radius over all strongly connected n-vertex tournaments has order Θ(n^-2), with liminf n² times the maximum at least π²/2 and limsup at most 16. There is no claim that the path board is the exact extremizer at every n.

## 4. Explicit fourth graphical and analytic coefficient

Let V,E be graph vertex and edge counts; P2=sum_v binom(deg(v),2) counts all wedges, t counts triangles. Define b4 as the distinct-site fourth connected Mayer integral, i.e. sum over all four-site subsets of ∑_{F connected spanning}(-1)^|E(F)|. In the following counts, copies are edge-subgraphs on four distinct sites (not necessarily induced):
b4 = −(#P4+#K1,3) + (#C4+#paw) − #diamond + #K4.
This is simply grouping connected spanning edge subsets by their size and shape.

**Exact analytic fourth coefficient:**
c4=[z^4]log I(G,z)=b4−4P2+3t−7E/2−V/4.

Proof: The exponential expansion sums ordered tuples of sites with factors 1+f_ij, f_ij=-1 for equal or adjacent sites and 0 otherwise; only distinct independent tuples survive. Its formal logarithm sums connected spanning edge subsets of the incompatibility graph of occurrences, divided by 4!. Such signed sums are the linear chromatic coefficient. Split the occurrence multiplicities:
- Four distinct sites give b4.
- (2,1,1): the three distinct sites must induce a connected graph. On a path of length2, duplicating the center produces a diamond (coefficient -4), duplicating either leaf a paw (-2 each). Divide by 2!, total -4 per induced P3. Triangle gives three K4 duplications, total -9. Since induced P3=P2−3t this is -4P2+3t.
- (3,1),(1,3),(2,2) on adjacent sites produce K4, contributing -6(1/6+1/6+1/4)=-7/2 per edge.
- All equal: -6/4!=-1/4 per site. All disconnected patterns are zero.

An integer-only replay compared 4c4=4α4−4α1α3−2α2²+4α1²α2−α1⁴ with the displayed formula for ALL 33,868 simple graphs of order 0..6. For each four-set its distinct coefficient was computed by literal inclusion-exclusion over the 64 possible edge subsets and a connectivity test. All checks passed. This clarifies why distinct-only b4 is not the analytic coefficient.

Independent mathematical review checked graph root induction, SCC thresholds, six-site extremum, all-order interval generating function and convergence, and repeated-occurrence coefficients. These results close the exact radius-threshold correction and fourth integral, not the general forbidden odd Hamilton-height surjectivity problem.
